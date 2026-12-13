-- StudySprint: decks table.
-- Run by hand in the Supabase SQL editor.

create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  -- Backup for DECK_NAME_MAX in src/lib/domain.ts; keep the two in sync.
  name text not null check (char_length(name) between 1 and 100),
  created_at timestamptz not null default now()
);

-- RLS on with no policies: the public (anon) key can read and write nothing.
-- The app talks to the database only from server code with the secret key.
alter table public.decks enable row level security;
