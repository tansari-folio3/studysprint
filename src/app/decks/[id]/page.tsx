import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, listCards } from "@/lib/db";
import { isUuid } from "@/lib/domain";
import { AddCardForm } from "./add-card-form";

// Always read fresh data; never query Supabase at build time.
export const dynamic = "force-dynamic";

export default async function DeckPage({
  params,
}: PageProps<"/decks/[id]">) {
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(deck.id);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-8">
      <div className="flex flex-col gap-2">
        <Link
          href="/"
          className="text-sm text-zinc-600 hover:underline dark:text-zinc-400"
        >
          ← All decks
        </Link>
        <h1 className="text-4xl font-semibold tracking-tight">{deck.name}</h1>
        {cards.length > 0 ? (
          <Link
            href={`/decks/${deck.id}/study`}
            className="self-start rounded bg-zinc-900 px-4 py-2 text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            Study
          </Link>
        ) : (
          <p className="text-zinc-600 dark:text-zinc-400">Add cards to study</p>
        )}
      </div>
      <AddCardForm deckId={deck.id} />
      <section className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold">
          Cards <span className="text-zinc-500">({cards.length})</span>
        </h2>
        {cards.length === 0 ? (
          <p className="text-zinc-600 dark:text-zinc-400">
            No cards yet. Add one above.
          </p>
        ) : (
          <ul className="divide-y divide-zinc-200 rounded border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {cards.map((card) => (
              <li key={card.id} className="flex gap-4 px-4 py-3">
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="font-medium break-words">{card.front}</span>
                  <span className="break-words text-zinc-600 dark:text-zinc-400">
                    {card.back}
                  </span>
                </div>
                <span className="shrink-0 text-sm text-zinc-600 dark:text-zinc-400">
                  Box {card.box}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
