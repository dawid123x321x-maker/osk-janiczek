-- Official cat. B question bank (catalog published by the Ministry of Infrastructure).
-- Texts and answers are stored 1:1. Only active students and admins can read them.

create table if not exists public.questions (
  id integer primary key,                -- "Numer pytania" from the official catalog
  catalog text not null,                 -- catalog version, e.g. 072026
  text text not null,
  answer_a text,
  answer_b text,
  answer_c text,
  correct text not null check (correct in ('T', 'N', 'A', 'B', 'C')),
  type text not null check (type in ('yes_no', 'abc')),
  scope text not null check (scope in ('basic', 'specialist')),
  points smallint not null check (points between 1 and 3),
  media text,                            -- object key in media storage (mp4 or webp)
  media_kind text generated always as (
    case when media like '%.mp4' then 'video' when media is null then null else 'image' end
  ) stored,
  translations jsonb not null default '{}'::jsonb, -- {en,de,ua}: {text,a,b,c}
  section text,                          -- our own topic grouping, filled later
  is_active boolean not null default true, -- false when removed from a newer catalog
  updated_at timestamptz not null default now()
);

create index if not exists questions_pool_idx on public.questions (scope, type, points) where is_active;
create index if not exists questions_section_idx on public.questions (section) where is_active;

alter table public.questions enable row level security;

drop policy if exists "questions: active users read" on public.questions;
create policy "questions: active users read" on public.questions
  for select to authenticated
  using (public.is_active_user() or public.is_admin());

drop policy if exists "questions: admin writes" on public.questions;
create policy "questions: admin writes" on public.questions
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

revoke all on public.questions from anon;
grant select, insert, update, delete on public.questions to authenticated;
