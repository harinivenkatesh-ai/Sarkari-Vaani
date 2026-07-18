-- Sarkari Vaani - initial schema
-- Run this in the Supabase SQL editor (Dashboard -> SQL Editor -> New query),
-- or via `supabase db push` if using the Supabase CLI.
-- It is idempotent: safe to run more than once.

-- =========================================================================
-- schemes: public catalogue of government schemes (read-only for visitors)
-- =========================================================================
create table if not exists public.schemes (
  id                   text primary key,
  name                 text not null,
  description          text,
  category             text not null,
  benefit_text         text,
  eligibility_criteria jsonb        default '{}'::jsonb,
  required_documents   jsonb        default '[]'::jsonb,
  state                text,
  source_url           text,
  portal_url           text,
  helpline             text,
  application_deadline text,
  created_at           timestamptz  default now()
);

create index if not exists schemes_category_idx on public.schemes (category);

-- =========================================================================
-- profiles: one row per authenticated user (mirrors auth.users.id)
-- =========================================================================
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  full_name  text,
  occupation text,
  location   text,
  phone      text,
  data       jsonb       default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- =========================================================================
-- cases: an application a user is working on for a given scheme
-- =========================================================================
create table if not exists public.cases (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  scheme_id  text references public.schemes (id) on delete set null,
  status     text        default 'draft',
  data       jsonb       default '{}'::jsonb,
  created_at timestamptz default now()
);

create index if not exists cases_user_id_idx on public.cases (user_id);

-- =========================================================================
-- case_documents: documents attached to a case
-- =========================================================================
create table if not exists public.case_documents (
  id         uuid primary key default gen_random_uuid(),
  case_id    uuid not null references public.cases (id) on delete cascade,
  name       text,
  status     text        default 'pending',
  file_url   text,
  data       jsonb       default '{}'::jsonb,
  created_at timestamptz default now()
);

create index if not exists case_documents_case_id_idx on public.case_documents (case_id);

-- =========================================================================
-- case_forms: the (single) filled form for a case (upserted by case_id)
-- =========================================================================
create table if not exists public.case_forms (
  id         uuid primary key default gen_random_uuid(),
  case_id    uuid not null unique references public.cases (id) on delete cascade,
  fields     jsonb       default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- =========================================================================
-- Row Level Security
-- =========================================================================
alter table public.schemes        enable row level security;
alter table public.profiles       enable row level security;
alter table public.cases          enable row level security;
alter table public.case_documents enable row level security;
alter table public.case_forms     enable row level security;

-- schemes: readable by everyone (anon + authenticated), no public writes
drop policy if exists "schemes are public" on public.schemes;
create policy "schemes are public"
  on public.schemes for select
  to anon, authenticated
  using (true);

-- profiles: a user can see and edit only their own profile
drop policy if exists "own profile" on public.profiles;
create policy "own profile"
  on public.profiles for all
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- cases: a user can see and edit only their own cases
drop policy if exists "own cases" on public.cases;
create policy "own cases"
  on public.cases for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- case_documents: access allowed only when the parent case belongs to the user
drop policy if exists "own case documents" on public.case_documents;
create policy "own case documents"
  on public.case_documents for all
  to authenticated
  using (exists (
    select 1 from public.cases c
    where c.id = case_documents.case_id and c.user_id = auth.uid()
  ))
  with check (exists (
    select 1 from public.cases c
    where c.id = case_documents.case_id and c.user_id = auth.uid()
  ));

-- case_forms: same ownership rule via the parent case
drop policy if exists "own case forms" on public.case_forms;
create policy "own case forms"
  on public.case_forms for all
  to authenticated
  using (exists (
    select 1 from public.cases c
    where c.id = case_forms.case_id and c.user_id = auth.uid()
  ))
  with check (exists (
    select 1 from public.cases c
    where c.id = case_forms.case_id and c.user_id = auth.uid()
  ));

-- =========================================================================
-- Seed: scheme catalogue (matches the app's mock data so the UI has content)
-- =========================================================================
insert into public.schemes
  (id, name, description, category, benefit_text, eligibility_criteria, required_documents, state, source_url, portal_url, helpline, application_deadline)
values
  ('pmfby',
   'PM Fasal Bima Yojana',
   'Crop insurance to protect farmers from natural disasters, pests, and diseases.',
   'farmer',
   '₹18,000 Estimated Benefit',
   '{"Occupation":"Land-owning or tenant farmer","Crops Covered":"Paddy, wheat, oilseeds, and other kharif/rabi crops","Condition":"Active crop loss due to natural calamity"}'::jsonb,
   '["Aadhaar Card","Bank Passbook","Land Ownership Proof","Crop Damage Photos"]'::jsonb,
   null, 'https://pmfby.gov.in', 'https://pmfby.gov.in', '1800-180-1551', '15–30 Days'),
  ('pmk',
   'PM Kisan Samman Nidhi',
   'Direct income support of ₹6,000 per year to small and marginal farmers.',
   'farmer',
   '₹6,000 per year',
   '{"Landholding":"Up to 2 hectares","Occupation":"Small and marginal farmer"}'::jsonb,
   '["Aadhaar Card","Bank Passbook","Land Records"]'::jsonb,
   null, 'https://pmkisan.gov.in', 'https://pmkisan.gov.in', '155261', '7–15 Days'),
  ('sdrf',
   'State Disaster Relief Fund',
   'Financial assistance to farmers affected by natural disasters like floods, drought, and cyclones.',
   'farmer',
   '₹5,000 – ₹20,000',
   '{"Trigger":"Declared natural disaster in district","Crop Loss":"More than 33% crop damage"}'::jsonb,
   '["Aadhaar Card","Land Records","Crop Damage Certificate"]'::jsonb,
   null, 'https://ndma.gov.in', null, '1070', '30–45 Days')
on conflict (id) do update set
  name                 = excluded.name,
  description          = excluded.description,
  category             = excluded.category,
  benefit_text         = excluded.benefit_text,
  eligibility_criteria = excluded.eligibility_criteria,
  required_documents   = excluded.required_documents,
  state                = excluded.state,
  source_url           = excluded.source_url,
  portal_url           = excluded.portal_url,
  helpline             = excluded.helpline,
  application_deadline = excluded.application_deadline;
