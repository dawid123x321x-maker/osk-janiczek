-- Exam simulator attempts. Students never write scores directly: answers go through
-- answer_exam() (no going back, server timestamps) and finish_exam() grades on the server.

create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  kind text not null default 'exam' check (kind in ('exam')),
  question_ids integer[] not null check (cardinality(question_ids) = 32),
  answers jsonb not null default '[]'::jsonb,   -- [{ "id": 123, "answer": "T" | "N" | "A" | "B" | "C" | null, "at": timestamptz }]
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  score smallint,
  passed boolean
);

create index if not exists exam_attempts_user_idx on public.exam_attempts (user_id, started_at desc);

alter table public.exam_attempts enable row level security;

drop policy if exists "exam_attempts: own read" on public.exam_attempts;
create policy "exam_attempts: own read" on public.exam_attempts
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- Inserts and updates only through the functions below.
revoke all on public.exam_attempts from anon, authenticated;
grant select on public.exam_attempts to authenticated;

-- Draws 32 questions with the WORD point split and opens an attempt.
-- Basic (yes/no): 10 x 3 pts, 6 x 2 pts, 4 x 1 pt. Specialist (A/B/C): 6 x 3, 4 x 2, 2 x 1. Total 74.
create or replace function public.start_exam()
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  ids integer[];
  new_id uuid;
begin
  if not (public.is_active_user() or public.is_admin()) then
    raise exception 'not allowed';
  end if;

  ids := array(
    select id from (
      (select id from questions where is_active and scope = 'basic' and type = 'yes_no' and points = 3 order by random() limit 10)
      union all (select id from questions where is_active and scope = 'basic' and type = 'yes_no' and points = 2 order by random() limit 6)
      union all (select id from questions where is_active and scope = 'basic' and type = 'yes_no' and points = 1 order by random() limit 4)
    ) b order by random()
  ) || array(
    select id from (
      (select id from questions where is_active and scope = 'specialist' and type = 'abc' and points = 3 order by random() limit 6)
      union all (select id from questions where is_active and scope = 'specialist' and type = 'abc' and points = 2 order by random() limit 4)
      union all (select id from questions where is_active and scope = 'specialist' and type = 'abc' and points = 1 order by random() limit 2)
    ) s order by random()
  );

  if cardinality(ids) <> 32 then
    raise exception 'question bank incomplete';
  end if;

  insert into exam_attempts (user_id, question_ids) values (auth.uid(), ids) returning id into new_id;
  return new_id;
end;
$$;

-- Saves the answer to the next question. Index must be the next unanswered one (no going back).
create or replace function public.answer_exam(attempt uuid, idx integer, choice text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  a exam_attempts;
begin
  select * into a from exam_attempts where id = attempt and user_id = auth.uid() for update;
  if not found or a.finished_at is not null then
    raise exception 'attempt closed';
  end if;
  if idx <> jsonb_array_length(a.answers) or idx > 31 then
    raise exception 'out of order';
  end if;
  if choice is not null and choice not in ('T', 'N', 'A', 'B', 'C') then
    raise exception 'bad answer';
  end if;
  update exam_attempts
    set answers = answers || jsonb_build_array(jsonb_build_object('id', question_ids[idx + 1], 'answer', choice, 'at', now()))
    where id = attempt;
end;
$$;

-- Closes the attempt: unanswered questions count as no answer. Pass mark 68 of 74.
create or replace function public.finish_exam(attempt uuid)
returns table (score smallint, passed boolean)
language plpgsql
security definer
set search_path = public
as $$
#variable_conflict use_column
declare
  a exam_attempts;
  total integer;
begin
  select * into a from exam_attempts where id = attempt and user_id = auth.uid() for update;
  if not found then
    raise exception 'not found';
  end if;
  if a.finished_at is null then
    select coalesce(sum(q.points), 0) into total
      from jsonb_array_elements(a.answers) e
      join questions q on q.id = (e ->> 'id')::int
      where e ->> 'answer' = q.correct;
    update exam_attempts
      set finished_at = now(), score = total, passed = total >= 68
      where id = attempt
      returning exam_attempts.score, exam_attempts.passed into a.score, a.passed;
  end if;
  return query select a.score, a.passed;
end;
$$;

revoke all on function public.start_exam() from public, anon;
revoke all on function public.answer_exam(uuid, integer, text) from public, anon;
revoke all on function public.finish_exam(uuid) from public, anon;
grant execute on function public.start_exam() to authenticated;
grant execute on function public.answer_exam(uuid, integer, text) to authenticated;
grant execute on function public.finish_exam(uuid) to authenticated;
