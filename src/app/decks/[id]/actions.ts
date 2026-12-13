"use server";

import { revalidatePath } from "next/cache";
import { createCard } from "@/lib/db";
import { isUuid, validateCardInput } from "@/lib/domain";

export type CreateCardState = {
  errors?: { front?: string; back?: string; form?: string };
  values?: { front: string; back: string };
};

export async function createCardAction(
  deckId: string,
  _prev: CreateCardState,
  formData: FormData,
): Promise<CreateCardState> {
  const rawFront = formData.get("front");
  const rawBack = formData.get("back");
  const values = {
    front: typeof rawFront === "string" ? rawFront : "",
    back: typeof rawBack === "string" ? rawBack : "",
  };
  // deckId is bound on the client, so never trust it.
  if (!isUuid(deckId)) {
    return { errors: { form: "This deck does not exist." }, values };
  }
  const result = validateCardInput({ front: rawFront, back: rawBack });
  if (!result.ok) return { errors: result.errors, values };
  try {
    await createCard(deckId, result.value);
  } catch (err) {
    console.error(err);
    return {
      errors: { form: "Could not save the card. Please try again." },
      values,
    };
  }
  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return {};
}
