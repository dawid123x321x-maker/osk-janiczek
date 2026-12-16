-- Public exam demo on the website: no account, no limit.
-- Fixed pool of 64 questions (twice an exam, same point split), drawn once here.
-- Anonymous visitors reach it only through the two functions below, never the table.

alter table public.questions add column if not exists in_demo boolean not null default false;

update public.questions set in_demo = false where in_demo;
update public.questions set in_demo = true where id in (
  (select id from questions where is_active and scope = 'basic' and type = 'yes_no' and points = 3 order by random() limit 20)
  union all (select id from questions where is_active and scope = 'basic' and type = 'yes_no' and points = 2 order by random() limit 12)
  union all (select id from questions where is_active and scope = 'basic' and type = 'yes_no' and points = 1 order by random() limit 8)
  union all (select id from questions where is_active and scope = 'specialist' and type = 'abc' and points = 3 order by random() limit 12)
  union all (select id from questions where is_active and scope = 'specialist' and type = 'abc' and points = 2 order by random() limit 8)
  union all (select id from questions where is_active and scope = 'specialist' and type = 'abc' and points = 1 order by random() limit 4)
);

-- 32 random questions from the pool in exam order, without correct answers.
create or replace function public.demo_exam()
returns table (id integer, text text, answer_a text, answer_b text, answer_c text, type text, scope text, points smallint, media text, media_kind text)
language sql
security definer
set search_path = public
as $$
  with b as (
    (select q.* from questions q where q.in_demo and q.scope = 'basic' and q.points = 3 order by random() limit 10)
    union all (select q.* from questions q where q.in_demo and q.scope = 'basic' and q.points = 2 order by random() limit 6)
    union all (select q.* from questions q where q.in_demo and q.scope = 'basic' and q.points = 1 order by random() limit 4)
  ), s as (
    (select q.* from questions q where q.in_demo and q.scope = 'specialist' and q.points = 3 order by random() limit 6)
    union all (select q.* from questions q where q.in_demo and q.scope = 'specialist' and q.points = 2 order by random() limit 4)
    union all (select q.* from questions q where q.in_demo and q.scope = 'specialist' and q.points = 1 order by random() limit 2)
  ), all_q as (
    select b.*, 0 as part, random() as r from b
    union all select s.*, 1 as part, random() as r from s
  )
  select id, text, answer_a, answer_b, answer_c, type, scope, points, media, media_kind
  from all_q order by part, r;
$$;

-- Correct answers for demo questions only (used after the demo is finished).
create or replace function public.demo_answers(ids integer[])
returns table (id integer, correct text)
language sql
security definer
set search_path = public
as $$
  select q.id, q.correct from questions q where q.in_demo and q.id = any (ids);
$$;

revoke all on function public.demo_exam() from public;
revoke all on function public.demo_answers(integer[]) from public;
grant execute on function public.demo_exam() to anon, authenticated;
grant execute on function public.demo_answers(integer[]) to anon, authenticated;

select count(*) filter (where in_demo) as demo_pool from public.questions;
