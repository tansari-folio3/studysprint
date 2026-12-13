"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/db";
import { validateDeckInput } from "@/lib/domain";

export type CreateDeckState = {
  errors?: { name?: string; form?: string };
  values?: { name: string };
};

export async function createDeckAction(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = formData.get("name");
  const values = { name: typeof raw === "string" ? raw : "" };
  const result = validateDeckInput({ name: raw });
  if (!result.ok) return { errors: result.errors, values };
  try {
    await createDeck(result.value.name);
  } catch (err) {
    console.error(err);
    return {
      errors: { form: "Could not save the deck. Please try again." },
      values,
    };
  }
  revalidatePath("/");
  return {};
}
