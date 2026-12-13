"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { recordAnswerAction } from "./actions";

export type StudyCard = { id: string; front: string; back: string; box: number };

const primaryButton =
  "rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900";
const secondaryButton =
  "rounded border border-zinc-300 px-4 py-2 disabled:opacity-50 dark:border-zinc-700";
const saveFailed = "Could not save your answer. Please try again.";

type Props = { deckId: string; cards: StudyCard[] };

/** Runs one session over cards already in study order, saving each answer. */
export function StudySession({ deckId, cards }: Props) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [right, setRight] = useState(0);
  const [missed, setMissed] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [restarting, startRestart] = useTransition();
  // Blocks a second click before the disabled state has rendered.
  const inFlight = useRef(false);

  // Save the answer before moving on, so closing the tab loses nothing.
  async function answer(correct: boolean) {
    if (inFlight.current) return;
    inFlight.current = true;
    setSaving(true);
    setError(null);
    const ok = await save(cards[index].id, correct);
    inFlight.current = false;
    setSaving(false);
    if (!ok) return;
    if (correct) setRight((n) => n + 1);
    else setMissed((n) => n + 1);
    setIndex((i) => i + 1);
    setRevealed(false);
  }

  async function save(cardId: string, correct: boolean): Promise<boolean> {
    try {
      const result = await recordAnswerAction(cardId, correct);
      if (!result.ok) setError(result.error);
      return result.ok;
    } catch {
      setError(saveFailed);
      return false;
    }
  }

  function studyAgain() {
    // Reload the cards from the server so the new order is used, and reset
    // in the same transition so the old order never shows.
    startRestart(() => {
      router.refresh();
      setIndex(0);
      setRevealed(false);
      setRight(0);
      setMissed(0);
      setError(null);
    });
  }

  if (index >= cards.length) {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Session complete</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Got it: {right} · Missed it: {missed}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={studyAgain}
            disabled={restarting}
            className={primaryButton}
          >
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
      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      {revealed ? (
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => answer(true)}
            disabled={saving}
            className={primaryButton}
          >
            Got it
          </button>
          <button
            type="button"
            onClick={() => answer(false)}
            disabled={saving}
            className={secondaryButton}
          >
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
