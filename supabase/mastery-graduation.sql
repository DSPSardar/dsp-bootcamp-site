-- DSP AI Agent Mastery — Graduation Challenge review and certificate issue
-- (docs/mastery-2027/J). Run once in the Supabase SQL editor, after mastery-schema.sql.
--
-- Adds: per-criterion marks and a result band on capstone submissions, a
-- `declined` status (plagiarism / not the student's own work), and the band on
-- the certificate so /verify can show it. Nothing existing is dropped.

alter table public.mastery_capstones
  add column if not exists marks jsonb,                 -- {"1": 6, "2": 5, ... "11": 7} per rubric criterion
  add column if not exists total smallint,              -- sum of marks, 0–100
  add column if not exists band text check (band in ('Pass','Merit','Distinction')),
  add column if not exists reviewer_email text,
  add column if not exists requirements_url text,
  add column if not exists workflow_url text,
  add column if not exists architecture_url text,
  add column if not exists test_report_url text,
  add column if not exists security_url text,
  add column if not exists cost_url text,
  add column if not exists handover_url text;

alter table public.mastery_capstones drop constraint if exists mastery_capstones_status_check;
alter table public.mastery_capstones
  add constraint mastery_capstones_status_check check (status in ('submitted','changes_requested','approved','declined'));

alter table public.mastery_certificates
  add column if not exists band text check (band in ('Pass','Merit','Distinction'));

-- Students may update their own submission while it is not yet approved (resubmission).
drop policy if exists "own capstone update" on public.mastery_capstones;
create policy "own capstone update" on public.mastery_capstones for update
  using (auth.uid() = user_id and status <> 'approved');
