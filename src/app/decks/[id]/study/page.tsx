import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getDeck, listCards } from "@/lib/db";
import { isUuid, orderForStudy } from "@/lib/domain";
import { StudySession, type StudyCard } from "./study-session";

// Always read fresh data; never query Supabase at build time.
export const dynamic = "force-dynamic";

export default async function StudyPage({
  params,
}: PageProps<"/decks/[id]/study">) {
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(deck.id);
  if (cards.length === 0) redirect(`/decks/${deck.id}`);

  // Send the client only what the session shows.
  const ordered: StudyCard[] = orderForStudy(cards).map((card) => ({
    id: card.id,
    front: card.front,
    back: card.back,
    box: card.box,
  }));

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-8">
      <div className="flex flex-col gap-2">
        <Link
          href={`/decks/${deck.id}`}
          className="text-sm text-zinc-600 hover:underline dark:text-zinc-400"
        >
          ← {deck.name}
        </Link>
        <h1 className="text-4xl font-semibold tracking-tight">Study</h1>
      </div>
      <StudySession deckId={deck.id} cards={ordered} />
    </main>
  );
}
