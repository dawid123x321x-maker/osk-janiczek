-- OSK Piotr Janiczek: admin panel (student accounts, offer/price, announcements)

-- Profiles: extra fields used by the admin panel ------------------------
alter table public.profiles
  add column if not exists email text,
  add column if not exists must_change_password boolean not null default false,
  add column if not exists exam_date date,
  add column if not exists admin_notes text check (char_length(admin_notes) <= 2000);

-- A switched-off account loses every right, admins included.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin' and is_active
  );
$$;

create or replace function public.is_active_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and is_active);
$$;

-- Students may only clear their own "change password" flag, nothing else.
create or replace function public.mark_password_changed()
returns void
language sql
volatile
security definer
set search_path = public
as $$
  update public.profiles set must_change_password = false where id = auth.uid();
$$;

revoke all on function public.mark_password_changed() from public, anon;
grant execute on function public.mark_password_changed() to authenticated;

-- Enrollment -> student account link ------------------------------------
alter table public.enrollments
  add column if not exists student_id uuid references public.profiles (id) on delete set null;

-- Offer shown on the public site (single row) --------------------------
create table if not exists public.offer (
  id smallint primary key default 1 check (id = 1),
  price_pln integer check (price_pln between 0 and 100000),
  instalments boolean not null default true,
  price_note text check (char_length(price_note) <= 200),
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles (id) on delete set null
);

insert into public.offer (id, instalments) values (1, true) on conflict (id) do nothing;

alter table public.offer enable row level security;

create policy "offer: public read" on public.offer
  for select to anon, authenticated using (true);

create policy "offer: admin update" on public.offer
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.offer to anon, authenticated;
grant update on public.offer to authenticated;

-- Announcements ----------------------------------------------------------
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null check (char_length(title) between 3 and 120),
  body text check (char_length(body) <= 2000),
  audience text not null default 'both' check (audience in ('site', 'students', 'both')),
  published boolean not null default true,
  expires_on date,
  created_by uuid references public.profiles (id) on delete set null
);

alter table public.announcements enable row level security;

create policy "announcements: public read" on public.announcements
  for select to anon, authenticated
  using (
    published
    and (expires_on is null or expires_on >= current_date)
    and (audience in ('site', 'both') or (audience = 'students' and public.is_active_user()))
  );

create policy "announcements: admin full access" on public.announcements
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create index if not exists announcements_created_at_idx on public.announcements (created_at desc);

grant select on public.announcements to anon, authenticated;
grant insert, update, delete on public.announcements to authenticated;
