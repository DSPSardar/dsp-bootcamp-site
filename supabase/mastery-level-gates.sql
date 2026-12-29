-- DSP AI Agent Mastery — level gates (docs/mastery-2027/D §3, owner decision 30 Dec 2026).
-- Run once in the Supabase SQL editor, after mastery-schema.sql. Additive: nothing is dropped.
--
-- One row per student per level. The student takes the 10-question check (marked on the
-- server, score kept here), links the level's artefacts and ticks the checklist, then
-- submits; the DSP team approves in /app/admin/gates, which awards the level badge.

create table if not exists public.mastery_gates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  level smallint not null check (level between 1 and 7),
  artefacts jsonb not null default '{}'::jsonb,       -- {"idea_filter": "https://…", "jd": "https://…"}
  checklist jsonb,                                     -- [true, true, …] as ticked by the student
  notes text,
  check_score smallint,                                -- latest attempt, out of 10
  check_answers jsonb,                                 -- [1, 1, 0, …] option indexes of the latest attempt
  check_attempts smallint not null default 0,
  status text not null default 'draft'
    check (status in ('draft','submitted','changes_requested','approved','declined')),
  feedback text,
  reviewer_email text,
  reviewed_at timestamptz,
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, level)
);

alter table public.mastery_gates enable row level security;

drop policy if exists "own gate read" on public.mastery_gates;
create policy "own gate read" on public.mastery_gates for select using (auth.uid() = user_id);

drop policy if exists "own gate insert" on public.mastery_gates;
create policy "own gate insert" on public.mastery_gates for insert with check (auth.uid() = user_id);

-- A student may edit their row until it is approved (retake the check, fix a link, resubmit).
drop policy if exists "own gate update" on public.mastery_gates;
create policy "own gate update" on public.mastery_gates for update
  using (auth.uid() = user_id and status <> 'approved');

create index if not exists mastery_gates_status_idx on public.mastery_gates (status, submitted_at desc);
