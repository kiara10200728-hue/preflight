-- Preflight initial schema: profiles, domains, questions, attempts, and RLS.

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

create type public.skill_level as enum ('beginner', 'intermediate', 'advanced');

comment on type public.skill_level is
  'Self-assessed or system-assessed proficiency within a domain track.';

create type public.question_difficulty as enum ('easy', 'medium', 'hard');

comment on type public.question_difficulty is
  'Relative difficulty of an interview question within its domain.';

create type public.question_source as enum ('ai', 'seed');

comment on type public.question_source is
  'Whether a question was AI-generated at runtime or seeded/curated manually.';

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------

create table public.profiles (
  -- Primary key; mirrors auth.users.id for the signed-in (or anonymous) user.
  id uuid primary key references auth.users (id) on delete cascade,

  -- Human-readable name shown in the UI; defaults from sign-up metadata or Guest.
  display_name text not null default 'Guest',

  -- When the profile row was first created (usually at sign-up).
  created_at timestamptz not null default now()
);

comment on table public.profiles is
  'App-level user profile linked 1:1 with Supabase Auth users.';

-- ---------------------------------------------------------------------------
-- domains
-- ---------------------------------------------------------------------------

create table public.domains (
  -- Stable primary key referenced by questions and user_domain_profiles.
  id uuid primary key default gen_random_uuid(),

  -- URL-safe identifier, e.g. dsa, system-design, python.
  slug text not null unique,

  -- Display name shown in domain pickers and navigation.
  name text not null,

  -- Short description of what this question bank covers.
  description text not null
);

comment on table public.domains is
  'Interview domain tracks (DSA, system design, language-specific, etc.).';

-- ---------------------------------------------------------------------------
-- user_domain_profiles
-- ---------------------------------------------------------------------------

create table public.user_domain_profiles (
  -- The authenticated user this per-domain profile belongs to.
  user_id uuid not null references auth.users (id) on delete cascade,

  -- Which domain track this profile is for.
  domain_id uuid not null references public.domains (id) on delete cascade,

  -- User''s self-reported level when they pick or join a domain track.
  self_rated_level public.skill_level not null,

  -- System-derived level from attempt performance; null until enough data exists.
  assessed_level public.skill_level,

  -- When the user first set up this domain profile.
  created_at timestamptz not null default now(),

  primary key (user_id, domain_id)
);

comment on table public.user_domain_profiles is
  'Per-user, per-domain skill context used to tailor question difficulty.';

-- ---------------------------------------------------------------------------
-- questions
-- ---------------------------------------------------------------------------

create table public.questions (
  -- Unique identifier for a reusable question row.
  id uuid primary key default gen_random_uuid(),

  -- Domain this question belongs to.
  domain_id uuid not null references public.domains (id) on delete cascade,

  -- easy | medium | hard within the domain.
  difficulty public.question_difficulty not null,

  -- Full interview question text presented to the user.
  question_text text not null,

  -- Free-form tags for filtering, e.g. {arrays,hash-maps}.
  topic_tags text[] not null default '{}',

  -- ai = generated on demand; seed = curated and stored for reuse.
  generated_by public.question_source not null default 'seed',

  -- When the question was first stored.
  created_at timestamptz not null default now()
);

comment on table public.questions is
  'Reusable interview questions, including AI-generated ones worth keeping.';

-- ---------------------------------------------------------------------------
-- attempts
-- ---------------------------------------------------------------------------

create table public.attempts (
  -- Unique identifier for one answered question session.
  id uuid primary key default gen_random_uuid(),

  -- User who submitted this attempt (includes anonymous auth users).
  user_id uuid not null references auth.users (id) on delete cascade,

  -- Question that was attempted.
  question_id uuid not null references public.questions (id) on delete cascade,

  -- Raw answer text (spoken transcript or typed response).
  user_answer text not null,

  -- Overall score from 0–100 assigned by the feedback engine.
  score integer not null check (score >= 0 and score <= 100),

  -- Short human-readable summary of the evaluation.
  feedback_summary text not null,

  -- Structured feedback: strengths, gaps, improved_answer, etc.
  feedback_detail jsonb not null default '{}',

  -- When the attempt was submitted.
  created_at timestamptz not null default now()
);

comment on table public.attempts is
  'A single user answer plus scored feedback for one question.';

create index attempts_user_id_created_at_idx
  on public.attempts (user_id, created_at desc);

create index questions_domain_id_difficulty_idx
  on public.questions (domain_id, difficulty);

-- ---------------------------------------------------------------------------
-- Auto-create profile on sign-up (email, password, or anonymous)
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', 'Guest')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Seed domains
-- ---------------------------------------------------------------------------

insert into public.domains (slug, name, description) values
  (
    'dsa',
    'Data Structures & Algorithms',
    'Core CS fundamentals: arrays, trees, graphs, dynamic programming, and complexity analysis.'
  ),
  (
    'system-design',
    'System Design',
    'Scalable architecture, tradeoffs, data modeling, and distributed systems interviews.'
  ),
  (
    'frontend',
    'Frontend',
    'Browser APIs, React, performance, accessibility, and UI architecture questions.'
  ),
  (
    'backend',
    'Backend',
    'APIs, databases, caching, concurrency, and service reliability.'
  ),
  (
    'behavioral',
    'Behavioral',
    'STAR-format stories, collaboration, conflict, and leadership scenarios.'
  ),
  (
    'javascript',
    'JavaScript',
    'Language-specific depth: closures, event loop, prototypes, and TypeScript interop.'
  ),
  (
    'python',
    'Python',
    'Language-specific depth: data model, GIL, decorators, and standard library patterns.'
  );

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.domains enable row level security;
alter table public.user_domain_profiles enable row level security;
alter table public.questions enable row level security;
alter table public.attempts enable row level security;

-- profiles: users manage their own row
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- domains & questions: publicly readable
create policy "Domains are publicly readable"
  on public.domains for select
  to anon, authenticated
  using (true);

create policy "Questions are publicly readable"
  on public.questions for select
  to anon, authenticated
  using (true);

-- user_domain_profiles: users manage their own rows
create policy "Users can view own domain profiles"
  on public.user_domain_profiles for select
  using (auth.uid() = user_id);

create policy "Users can insert own domain profiles"
  on public.user_domain_profiles for insert
  with check (auth.uid() = user_id);

create policy "Users can update own domain profiles"
  on public.user_domain_profiles for update
  using (auth.uid() = user_id);

create policy "Users can delete own domain profiles"
  on public.user_domain_profiles for delete
  using (auth.uid() = user_id);

-- attempts: users manage their own rows
create policy "Users can view own attempts"
  on public.attempts for select
  using (auth.uid() = user_id);

create policy "Users can insert own attempts"
  on public.attempts for insert
  with check (auth.uid() = user_id);

create policy "Users can update own attempts"
  on public.attempts for update
  using (auth.uid() = user_id);

create policy "Users can delete own attempts"
  on public.attempts for delete
  using (auth.uid() = user_id);
