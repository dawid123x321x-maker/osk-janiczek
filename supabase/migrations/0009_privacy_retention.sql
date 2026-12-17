-- Data retention promised in the privacy policy (full audit of 17.12.2026).
-- A daily job (/api/cron/porzadki, Vercel Cron) calls these with the server key.

-- When access was switched off: accounts switched off for 12 months are deleted.
alter table public.profiles add column if not exists deactivated_at timestamptz;
update public.profiles set deactivated_at = now() where not is_active and deactivated_at is null;
grant select (deactivated_at) on public.profiles to authenticated;

-- Enrollments older than 12 months that did not turn into an active student account.
create or replace function public.delete_stale_enrollments()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  n integer;
begin
  delete from enrollments
   where created_at < now() - interval '12 months'
     and student_id is null;
  get diagnostics n = row_count;
  return n;
end;
$$;

-- Student accounts switched off more than 12 months ago (the job deletes them through the Auth API).
create or replace function public.stale_students()
returns setof uuid
language sql
stable
security definer
set search_path = public
as $$
  select id from profiles
   where role = 'student' and not is_active and deactivated_at < now() - interval '12 months';
$$;

revoke all on function public.delete_stale_enrollments() from public, anon, authenticated;
revoke all on function public.stale_students() from public, anon, authenticated;
grant execute on function public.delete_stale_enrollments() to service_role;
grant execute on function public.stale_students() to service_role;
