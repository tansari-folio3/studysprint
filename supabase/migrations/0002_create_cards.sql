-- StudySprint: cards table.
-- Run by hand in the Supabase SQL editor, after 0001_create_decks.sql.

create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks (id) on delete cascade,
  -- Backup for CARD_TEXT_MAX in src/lib/domain.ts; keep the two in sync.
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  -- Backup for BOX_MIN / BOX_MAX in src/lib/domain.ts.
  box int not null default 1 check (box between 1 and 5),
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- Deck page lists a deck's cards oldest first.
create index if not exists cards_deck_id_created_at_idx
  on public.cards (deck_id, created_at);

-- RLS on with no policies: the public (anon) key can read and write nothing.
-- The app talks to the database only from server code with the secret key.
alter table public.cards enable row level security;
