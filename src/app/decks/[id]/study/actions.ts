"use server";

import { getCard, updateCardReview } from "@/lib/db";
import { isUuid, nextBox } from "@/lib/domain";

export type RecordAnswerResult = { ok: true } | { ok: false; error: string };

const unknownCard = "This card does not exist.";

/**
 * Saves one study answer. Takes only the card id and whether the answer was
 * right; the server reads the current box and works out the next one, so the
 * client never sends a box number.
 *
 * No revalidatePath here on purpose: it would re-render the study page and
 * reorder the cards mid-session. The deck pages are force-dynamic, so they
 * always show the saved boxes anyway.
 */
export async function recordAnswerAction(
  cardId: unknown,
  correct: unknown,
): Promise<RecordAnswerResult> {
  // Both values come from the client, so never trust them.
  if (typeof cardId !== "string" || !isUuid(cardId)) {
    return { ok: false, error: unknownCard };
  }
  if (typeof correct !== "boolean") {
    return { ok: false, error: "The answer must be right or wrong." };
  }
  try {
    const card = await getCard(cardId);
    if (!card) return { ok: false, error: unknownCard };
    await updateCardReview(card.id, nextBox(card.box, correct), new Date());
  } catch (err) {
    console.error(err);
    return { ok: false, error: "Could not save your answer. Please try again." };
  }
  return { ok: true };
}
