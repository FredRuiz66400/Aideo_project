-- Phase 1 - Core backend schema for Aidéo
-- PostgreSQL + RLS policies (Supabase)

create extension if not exists "pgcrypto";

-- ===== Enums =====
do $$
begin
  if not exists (select 1 from pg_type where typname = 'user_role') then
    create type public.user_role as enum ('aidant', 'pro', 'admin');
  end if;
end $$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'assessment_priority') then
    create type public.assessment_priority as enum ('prioritaire', 'a_verifier', 'complementaire');
  end if;
end $$;

-- ===== Tables =====
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.user_role not null default 'aidant',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.benefit_programs (
  id text primary key,
  name text not null,
  organization text not null,
  official_url text not null,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.eligibility_rules (
  id uuid primary key default gen_random_uuid(),
  program_id text not null references public.benefit_programs(id) on delete cascade,
  version text not null,
  rule_tree jsonb not null,
  is_active boolean not null default true,
  effective_from date,
  effective_to date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.situations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  is_anonymous boolean not null default true,
  departement text,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_runs (
  id uuid primary key default gen_random_uuid(),
  situation_id uuid not null references public.situations(id) on delete cascade,
  engine_version text not null,
  estimation_min integer not null default 0,
  estimation_max integer not null default 0,
  summary jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_results (
  id bigint generated always as identity primary key,
  run_id uuid not null references public.assessment_runs(id) on delete cascade,
  program_id text not null references public.benefit_programs(id) on delete restrict,
  priority public.assessment_priority not null,
  explanation text,
  amount_min integer,
  amount_max integer,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_events (
  id bigint generated always as identity primary key,
  actor_user_id uuid references auth.users(id) on delete set null,
  event_type text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ===== Indexes =====
create index if not exists idx_situations_user_id on public.situations(user_id);
create index if not exists idx_assessment_runs_situation_id on public.assessment_runs(situation_id);
create index if not exists idx_assessment_results_run_id on public.assessment_results(run_id);
create index if not exists idx_eligibility_rules_program_id on public.eligibility_rules(program_id);
create index if not exists idx_audit_events_event_type on public.audit_events(event_type);

-- ===== RLS =====
alter table public.profiles enable row level security;
alter table public.benefit_programs enable row level security;
alter table public.eligibility_rules enable row level security;
alter table public.situations enable row level security;
alter table public.assessment_runs enable row level security;
alter table public.assessment_results enable row level security;
alter table public.audit_events enable row level security;

-- profiles: each user can read/update own profile only
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
on public.profiles
for select
to authenticated
using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
on public.profiles
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
on public.profiles
for insert
to authenticated
with check (auth.uid() = id);

-- benefit_programs: public read-only access
drop policy if exists "benefit_programs_read_public" on public.benefit_programs;
create policy "benefit_programs_read_public"
on public.benefit_programs
for select
to anon, authenticated
using (active = true);

-- eligibility_rules: read restricted to authenticated (for future admin tools)
drop policy if exists "eligibility_rules_read_authenticated" on public.eligibility_rules;
create policy "eligibility_rules_read_authenticated"
on public.eligibility_rules
for select
to authenticated
using (true);

-- situations / runs / results / audit_events:
-- no user-level client policy by default in phase 1.
-- Access is intended through secure server API routes.

-- ===== Seeds =====
insert into public.benefit_programs (id, name, organization, official_url, active)
values
  ('apa', 'Allocation personnalisée d''autonomie (APA)', 'Conseil départemental', 'https://www.service-public.fr/particuliers/vosdroits/F32100', true),
  ('apl_als', 'Aide personnalisée au logement (APL) / ALS', 'CAF ou MSA', 'https://www.service-public.fr/particuliers/vosdroits/N31996', true),
  ('reversion', 'Retraite de réversion', 'Caisse de retraite du défunt', 'https://www.service-public.fr/particuliers/vosdroits/F23408', true),
  ('css', 'Complémentaire santé solidaire (CSS)', 'CPAM', 'https://www.service-public.fr/particuliers/vosdroits/F31800', true),
  ('credit_impot', 'Crédit d''impôt services à la personne', 'Impôts', 'https://www.service-public.fr/particuliers/vosdroits/F20466', true),
  ('aides_locales', 'Aides locales départementales', 'Conseil départemental / CCAS', 'https://www.service-public.fr/particuliers/vosdroits/N31800', true)
on conflict (id) do update
set
  name = excluded.name,
  organization = excluded.organization,
  official_url = excluded.official_url,
  active = excluded.active,
  updated_at = now();
