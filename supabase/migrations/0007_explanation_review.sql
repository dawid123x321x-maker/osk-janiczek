-- Explanation review: a note for the instructor ("to check" reasons) and who approved it.
alter table public.questions add column if not exists explanation_note text;
alter table public.questions add column if not exists explanation_reviewed_at timestamptz;
create index if not exists questions_explanation_idx on public.questions (explanation_reviewed) where explanation is not null;

-- Loads prepared explanations; never overwrites one the instructor already approved.
create or replace function public.import_explanations(items jsonb)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  n integer;
begin
  if not public.is_admin() then
    raise exception 'not allowed';
  end if;
  update questions q
     set explanation = i.explanation,
         explanation_source = i.source,
         explanation_note = nullif(i.note, '')
    from jsonb_to_recordset(items) as i(id integer, explanation text, source text, note text)
   where q.id = i.id and not q.explanation_reviewed;
  get diagnostics n = row_count;
  return n;
end;
$$;

revoke all on function public.import_explanations(jsonb) from public, anon;
grant execute on function public.import_explanations(jsonb) to authenticated;
