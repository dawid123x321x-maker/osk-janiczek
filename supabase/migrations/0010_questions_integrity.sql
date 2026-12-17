-- Question bank integrity after the full audit of 17.12.2026.

-- 1. Demo draws only questions that are still in the current catalog.
create or replace function public.demo_exam()
returns table (id integer, text text, answer_a text, answer_b text, answer_c text, type text, scope text, points smallint, media text, media_kind text)
language sql
security definer
set search_path = public
as $$
  with pool as (select q.* from questions q where q.in_demo and q.is_active),
  b as (
    (select * from pool where scope = 'basic' and points = 3 order by random() limit 10)
    union all (select * from pool where scope = 'basic' and points = 2 order by random() limit 6)
    union all (select * from pool where scope = 'basic' and points = 1 order by random() limit 4)
  ), s as (
    (select * from pool where scope = 'specialist' and points = 3 order by random() limit 6)
    union all (select * from pool where scope = 'specialist' and points = 2 order by random() limit 4)
    union all (select * from pool where scope = 'specialist' and points = 1 order by random() limit 2)
  ), all_q as (
    select b.*, 0 as part, random() as r from b
    union all select s.*, 1 as part, random() as r from s
  )
  select id, text, answer_a, answer_b, answer_c, type, scope, points, media, media_kind
  from all_q order by part, r;
$$;

-- 2. After a new catalog: questions that left it leave the demo pool, and the pool is topped up
--    to twice an exam (same point split) with random current questions. Called by the import.
create or replace function public.refresh_demo_pool()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  g record;
  missing integer;
  added integer := 0;
begin
  -- Admin in the app, the server key, or the SQL Editor (session user postgres).
  if not public.is_admin() and coalesce(auth.role(), '') <> 'service_role'
     and session_user not in ('postgres', 'supabase_admin') then
    raise exception 'not allowed';
  end if;
  update questions set in_demo = false where in_demo and not is_active;
  for g in
    select * from (values ('basic', 3, 20), ('basic', 2, 12), ('basic', 1, 8),
                          ('specialist', 3, 12), ('specialist', 2, 8), ('specialist', 1, 4)) v(scope, points, target)
  loop
    select g.target - count(*) into missing from questions
     where in_demo and is_active and scope = g.scope and points = g.points;
    if missing > 0 then
      update questions set in_demo = true where id in (
        select id from questions
         where is_active and not in_demo and scope = g.scope and points = g.points
         order by random() limit missing);
      added := added + missing;
    end if;
  end loop;
  return added;
end;
$$;

revoke all on function public.refresh_demo_pool() from public, anon;
grant execute on function public.refresh_demo_pool() to authenticated, service_role;

select public.refresh_demo_pool();

-- 3. A question changed by a new catalog loses its "approved" explanation, so students never
--    see an explanation written for the old wording or the old correct answer.
create or replace function public.questions_reset_review()
returns trigger
language plpgsql
as $$
begin
  if new.text is distinct from old.text
     or new.correct is distinct from old.correct
     or new.answer_a is distinct from old.answer_a
     or new.answer_b is distinct from old.answer_b
     or new.answer_c is distinct from old.answer_c
     or new.media is distinct from old.media then
    if old.explanation_reviewed then
      new.explanation_reviewed := false;
      new.explanation_reviewed_at := null;
      new.explanation_note := concat_ws(' ', nullif(old.explanation_note, ''),
        'Pytanie zmienione w nowym katalogu: sprawdź, czy wyjaśnienie nadal pasuje.');
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists questions_reset_review on public.questions;
create trigger questions_reset_review before update on public.questions
  for each row execute function public.questions_reset_review();

-- 4. The server also keeps the 25 minutes: answers more than 2 minutes after the end are refused.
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
  if now() > a.started_at + interval '27 minutes' then
    raise exception 'time over';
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
