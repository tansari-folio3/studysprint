"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export type StudyCard = { id: string; front: string; back: string; box: number };

const primaryButton =
  "rounded bg-zinc-900 px-4 py-2 text-white dark:bg-zinc-100 dark:text-zinc-900";
const secondaryButton =
  "rounded border border-zinc-300 px-4 py-2 dark:border-zinc-700";

type Props = { deckId: string; cards: StudyCard[] };

/** Runs one session over cards already in study order. Saves nothing yet. */
export function StudySession({ deckId, cards }: Props) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  function next() {
    setIndex((i) => i + 1);
    setRevealed(false);
  }

  function studyAgain() {
    setIndex(0);
    setRevealed(false);
    // Reload the cards from the server so the new order is used.
    router.refresh();
  }

  if (index >= cards.length) {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Session complete</h2>
        <div className="flex gap-3">
          <button type="button" onClick={studyAgain} className={primaryButton}>
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className={secondaryButton}>
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  const card = cards[index];
  return (
    <section className="flex flex-col gap-4">
      <div className="flex justify-between text-sm text-zinc-600 dark:text-zinc-400">
        <span>Box {card.box}</span>
        <span>
          {index + 1} / {cards.length}
        </span>
      </div>
      <div className="flex flex-col gap-3 rounded border border-zinc-200 p-6 dark:border-zinc-800">
        <p className="text-xl font-medium break-words">{card.front}</p>
        {revealed && (
          <p className="break-words text-zinc-600 dark:text-zinc-400">
            {card.back}
          </p>
        )}
      </div>
      {revealed ? (
        <div className="flex gap-3">
          <button type="button" onClick={next} className={primaryButton}>
            Got it
          </button>
          <button type="button" onClick={next} className={secondaryButton}>
            Missed it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={`self-start ${primaryButton}`}
        >
          Show answer
        </button>
      )}
    </section>
  );
}
