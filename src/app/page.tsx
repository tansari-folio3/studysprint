import Link from "next/link";
import { listDecks } from "@/lib/db";
import { SITE_NAME } from "@/lib/site";
import { CreateDeckForm } from "./create-deck-form";

// Always read fresh data; never query Supabase at build time.
export const dynamic = "force-dynamic";

export default async function Home() {
  const decks = await listDecks();

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-8">
      <h1 className="text-4xl font-semibold tracking-tight">{SITE_NAME}</h1>
      <CreateDeckForm />
      <section className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold">Decks</h2>
        {decks.length === 0 ? (
          <p className="text-zinc-600 dark:text-zinc-400">
            No decks yet. Create one above.
          </p>
        ) : (
          <ul className="divide-y divide-zinc-200 rounded border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {decks.map((deck) => (
              <li key={deck.id}>
                <Link
                  href={`/decks/${deck.id}`}
                  className="flex justify-between px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                >
                  <span className="font-medium">{deck.name}</span>
                  <span className="text-sm text-zinc-600 dark:text-zinc-400">
                    {deck.cardCount} {deck.cardCount === 1 ? "card" : "cards"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
