import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { BOX_MIN, type CardInput } from "./domain";

// Server-only data access. Reads secrets only from process.env and is never
// imported by client components (the "server-only" import enforces that).

export type DeckSummary = {
  id: string;
  name: string;
  createdAt: string;
  cardCount: number;
};

export type Deck = { id: string; name: string; createdAt: string };

export type Card = {
  id: string;
  deckId: string;
  front: string;
  back: string;
  box: number;
  lastReviewedAt: string | null;
  createdAt: string;
};

let client: SupabaseClient | undefined;

function db(): SupabaseClient {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SECRET_KEY environment variable.",
    );
  }
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

export async function listDecks(): Promise<DeckSummary[]> {
  // cards(count) asks PostgREST for each deck's card count in the same query.
  const { data, error } = await db()
    .from("decks")
    .select("id, name, created_at, cards(count)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Failed to list decks: ${error.message}`);
  return data.map((row) => ({
    id: row.id,
    name: row.name,
    createdAt: row.created_at,
    cardCount: (row.cards as { count: number }[])[0]?.count ?? 0,
  }));
}

export async function createDeck(name: string): Promise<void> {
  const { error } = await db().from("decks").insert({ name });
  if (error) throw new Error(`Failed to create deck: ${error.message}`);
}

/** Returns null when no deck has this id. Callers must pass a valid UUID. */
export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await db()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Failed to get deck: ${error.message}`);
  if (!data) return null;
  return { id: data.id, name: data.name, createdAt: data.created_at };
}

/** A deck's cards, oldest first. */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await db()
    .from("cards")
    .select("id, deck_id, front, back, box, last_reviewed_at, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });
  if (error) throw new Error(`Failed to list cards: ${error.message}`);
  return data.map((row) => ({
    id: row.id,
    deckId: row.deck_id,
    front: row.front,
    back: row.back,
    box: row.box,
    lastReviewedAt: row.last_reviewed_at,
    createdAt: row.created_at,
  }));
}

/** Inserts a new card into box 1. Input must already be validated. */
export async function createCard(
  deckId: string,
  input: CardInput,
): Promise<void> {
  const { error } = await db()
    .from("cards")
    .insert({
      deck_id: deckId,
      front: input.front,
      back: input.back,
      box: BOX_MIN,
    });
  if (error) throw new Error(`Failed to create card: ${error.message}`);
}

export type CardBox = { id: string; deckId: string; box: number };

/** Returns null when no card has this id. Callers must pass a valid UUID. */
export async function getCard(id: string): Promise<CardBox | null> {
  const { data, error } = await db()
    .from("cards")
    .select("id, deck_id, box")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Failed to get card: ${error.message}`);
  if (!data) return null;
  return { id: data.id, deckId: data.deck_id, box: data.box };
}

/** Saves a card's new box and when it was last reviewed. */
export async function updateCardReview(
  id: string,
  box: number,
  reviewedAt: Date,
): Promise<void> {
  const { error } = await db()
    .from("cards")
    .update({ box, last_reviewed_at: reviewedAt.toISOString() })
    .eq("id", id);
  if (error) throw new Error(`Failed to update card: ${error.message}`);
}
