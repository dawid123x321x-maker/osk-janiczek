-- Practice by section and student progress.
-- question_progress keeps one row per student and question (latest result and counters),
-- so the size stays bounded: at most 2135 rows per student.

alter table public.questions add column if not exists explanation text;          -- shown after answering
alter table public.questions add column if not exists explanation_source text;   -- legal basis, e.g. "art. 25 ust. 1 Prawa o ruchu drogowym"
alter table public.questions add column if not exists explanation_reviewed boolean not null default false;

create table if not exists public.question_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id integer not null references public.questions (id) on delete cascade,
  attempts integer not null default 0,
  correct_count integer not null default 0,
  last_correct boolean not null,
  last_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

create index if not exists question_progress_user_idx on public.question_progress (user_id, last_at desc);

alter table public.question_progress enable row level security;

drop policy if exists "question_progress: own or admin read" on public.question_progress;
create policy "question_progress: own or admin read" on public.question_progress
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

revoke all on public.question_progress from anon, authenticated;
grant select on public.question_progress to authenticated;

-- Records a practice answer and returns the correct one. Checked on the server.
create or replace function public.answer_practice(question integer, choice text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  right_answer text;
  ok boolean;
begin
  if not (public.is_active_user() or public.is_admin()) then
    raise exception 'not allowed';
  end if;
  if choice not in ('T', 'N', 'A', 'B', 'C') then
    raise exception 'bad answer';
  end if;
  select correct into right_answer from questions where id = question and is_active;
  if right_answer is null then
    raise exception 'not found';
  end if;
  ok := choice = right_answer;
  insert into question_progress as p (user_id, question_id, attempts, correct_count, last_correct, last_at)
    values (auth.uid(), question, 1, case when ok then 1 else 0 end, ok, now())
    on conflict (user_id, question_id) do update
      set attempts = p.attempts + 1,
          correct_count = p.correct_count + case when ok then 1 else 0 end,
          last_correct = ok,
          last_at = now();
  return right_answer;
end;
$$;

-- Per-section summary for one student (own data, or any student for the admin).
create or replace function public.section_progress(student uuid default null)
returns table (section text, total integer, seen integer, mastered integer)
language sql
stable
security definer
set search_path = public
as $$
  select q.section,
         count(*)::int as total,
         count(p.question_id)::int as seen,
         count(*) filter (where p.last_correct)::int as mastered
    from questions q
    left join question_progress p
      on p.question_id = q.id and p.user_id = coalesce(student, auth.uid())
   where q.is_active
     and (student is null or student = auth.uid() or public.is_admin())
   group by q.section;
$$;

revoke all on function public.answer_practice(integer, text) from public, anon;
revoke all on function public.section_progress(uuid) from public, anon;
grant execute on function public.answer_practice(integer, text) to authenticated;
grant execute on function public.section_progress(uuid) to authenticated;

-- Admin overview: one row per student with practice and mock exam totals.
create or replace function public.students_progress()
returns table (user_id uuid, seen integer, mastered integer, exams integer, passed integer, last_score smallint, last_activity timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select p.id,
         coalesce(qp.seen, 0), coalesce(qp.mastered, 0),
         coalesce(ex.exams, 0), coalesce(ex.passed, 0), ex.last_score,
         greatest(qp.last_at, ex.last_at)
    from profiles p
    left join lateral (
      select count(*)::int as seen, count(*) filter (where last_correct)::int as mastered, max(last_at) as last_at
        from question_progress where question_progress.user_id = p.id
    ) qp on true
    left join lateral (
      select count(*)::int as exams, count(*) filter (where e.passed)::int as passed, max(e.finished_at) as last_at,
             (array_agg(e.score order by e.finished_at desc))[1] as last_score
        from exam_attempts e where e.user_id = p.id and e.finished_at is not null
    ) ex on true
   where p.role = 'student' and public.is_admin();
$$;

revoke all on function public.students_progress() from public, anon;
grant execute on function public.students_progress() to authenticated;
