-- OSK Piotr Janiczek: initial schema (profiles + enrollments)
-- Run in a Supabase project located in the EU (Frankfurt, eu-central-1).

-- Roles ---------------------------------------------------------------
create type public.user_role as enum ('student', 'instructor', 'admin');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.user_role not null default 'student',
  first_name text,
  last_name text,
  phone text,
  instructor_id uuid references public.profiles (id),
  is_active boolean not null default true, -- single switch used by the admin to turn access off
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create policy "profiles: read own" on public.profiles
  for select using (id = auth.uid());

create policy "profiles: instructor reads own students" on public.profiles
  for select using (instructor_id = auth.uid());

create policy "profiles: admin full access" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- Enrollments (form "Zapisz się na kurs") -----------------------------
create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'contacted', 'enrolled', 'rejected')),
  course text not null check (course in ('B', 'B-extra')),
  transmission text not null check (transmission in ('manual', 'automatic', 'undecided')),
  preferred_start text not null check (preferred_start in ('asap', '1-3m', 'later')),
  first_name text not null check (char_length(first_name) between 2 and 60),
  last_name text not null check (char_length(last_name) between 2 and 80),
  phone text not null check (char_length(phone) <= 20),
  email text not null check (char_length(email) <= 120),
  birth_date date not null,
  has_pkk text not null check (has_pkk in ('yes', 'no', 'unknown')),
  notes text check (char_length(notes) <= 1000),
  consent_data boolean not null check (consent_data),
  consent_marketing boolean not null default false,
  admin_notes text
);

alter table public.enrollments enable row level security;

-- Anyone may submit the public form, but only as a fresh "new" entry.
create policy "enrollments: public insert" on public.enrollments
  for insert to anon, authenticated
  with check (status = 'new' and admin_notes is null and consent_data);

-- Nobody but admins can read or change submissions.
create policy "enrollments: admin full access" on public.enrollments
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create index enrollments_created_at_idx on public.enrollments (created_at desc);

-- Explicit table privileges (RLS still decides which rows are allowed).
grant insert on public.enrollments to anon, authenticated;
grant select, update, delete on public.enrollments to authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
