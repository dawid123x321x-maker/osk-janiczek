-- Hardening after the full audit of 17.12.2026.
-- Run AFTER the matching app version is deployed (the app then writes enrollments with the server key).

-- 1. Rate limits for sign-in and the enrollment form ------------------------------
-- Buckets hold a hashed client IP or e-mail, never the raw value. Rows older than a day are removed.
create table if not exists public.rate_limit_events (
  bucket text not null,
  at timestamptz not null default now()
);
create index if not exists rate_limit_events_idx on public.rate_limit_events (bucket, at desc);
alter table public.rate_limit_events enable row level security; -- no policies: server key only
revoke all on public.rate_limit_events from anon, authenticated;

-- True when the bucket already has p_max events in the last p_window_seconds.
-- Otherwise records one event (when p_record) and returns false.
create or replace function public.rate_limited(p_bucket text, p_max integer, p_window_seconds integer, p_record boolean default true)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  n integer;
begin
  delete from rate_limit_events where at < now() - interval '1 day';
  select count(*) into n from rate_limit_events
   where bucket = p_bucket and at > now() - make_interval(secs => p_window_seconds);
  if n >= p_max then
    return true;
  end if;
  if p_record then
    insert into rate_limit_events (bucket) values (p_bucket);
  end if;
  return false;
end;
$$;

revoke all on function public.rate_limited(text, integer, integer, boolean) from public, anon, authenticated;
grant execute on function public.rate_limited(text, integer, integer, boolean) to service_role;

-- 2. Enrollments are written only by the server (with bot checks and rate limits) ----
-- The publishable key is public by design, so direct inserts would skip those checks.
drop policy if exists "enrollments: public insert" on public.enrollments;
revoke insert on public.enrollments from anon, authenticated;

-- 3. Internal notes are not readable with a student's own session --------------------
-- Admin pages read them with the server key after checking the admin role.
revoke select on public.profiles from authenticated;
grant select (id, role, first_name, last_name, phone, instructor_id, is_active, created_at,
              email, must_change_password, exam_date)
  on public.profiles to authenticated;

revoke select on public.questions from authenticated;
grant select (id, catalog, text, answer_a, answer_b, answer_c, correct, type, scope, points, media,
              media_kind, translations, section, is_active, updated_at, in_demo, explanation,
              explanation_source, explanation_reviewed, explanation_reviewed_at)
  on public.questions to authenticated;

-- 4. Clearing the "change password" flag is done by the server after a real change ---
revoke execute on function public.mark_password_changed() from authenticated;
