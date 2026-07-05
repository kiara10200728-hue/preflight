-- Practice support: persist onboarding statement + allow AI question inserts.

alter table public.user_domain_profiles
  add column if not exists self_assessment_statement text;

comment on column public.user_domain_profiles.self_assessment_statement is
  'Exact self-assessment statement the user picked during onboarding.';

create policy "Authenticated users can insert AI questions"
  on public.questions for insert
  to authenticated
  with check (generated_by = 'ai');
