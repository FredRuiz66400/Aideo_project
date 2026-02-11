-- Phase 2 (incremental): add a public access token for anonymous result retrieval
alter table if exists public.assessment_runs
add column if not exists public_token uuid not null default gen_random_uuid();

create unique index if not exists idx_assessment_runs_public_token
on public.assessment_runs(public_token);
