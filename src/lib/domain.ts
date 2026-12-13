export const DECK_NAME_MAX = 100;

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<keyof T, string>> };

export type DeckInput = { name: string };

export function validateDeckInput(raw: {
  name?: unknown;
}): ValidationResult<DeckInput> {
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  if (name === "") {
    return { ok: false, errors: { name: "Name is required." } };
  }
  // Count code points (like Postgres char_length), not UTF-16 units.
  if ([...name].length > DECK_NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Name must be ${DECK_NAME_MAX} characters or fewer.` },
    };
  }
  return { ok: true, value: { name } };
}
