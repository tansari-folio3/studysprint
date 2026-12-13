import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Server-only data access. Reads secrets only from process.env and is never
// imported by client components (the "server-only" import enforces that).

export type DeckSummary = {
  id: string;
  name: string;
  createdAt: string;
  cardCount: number;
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
  const { data, error } = await db()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Failed to list decks: ${error.message}`);
  // The cards table arrives in ticket 04; until then every deck has 0 cards.
  return data.map((row) => ({
    id: row.id,
    name: row.name,
    createdAt: row.created_at,
    cardCount: 0,
  }));
}

export async function createDeck(name: string): Promise<void> {
  const { error } = await db().from("decks").insert({ name });
  if (error) throw new Error(`Failed to create deck: ${error.message}`);
}
