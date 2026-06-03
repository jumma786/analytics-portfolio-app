create extension if not exists pgcrypto;

create table if not exists interest_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  team_name text,
  notes text,
  created_at timestamptz not null default now()
);

create unique index if not exists interest_submissions_email_idx
  on interest_submissions (email);

create index if not exists interest_submissions_created_at_idx
  on interest_submissions (created_at desc);