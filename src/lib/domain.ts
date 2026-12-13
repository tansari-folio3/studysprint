export const DECK_NAME_MAX = 100;
export const CARD_TEXT_MAX = 200;
export const BOX_MIN = 1;
export const BOX_MAX = 5;

/** The box a card moves to after an answer. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, BOX_MAX) : BOX_MIN;
}

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<keyof T, string>> };

/** Error message for a trimmed required text field, or undefined if valid. */
function checkText(
  value: string,
  label: string,
  max: number,
): string | undefined {
  if (value === "") return `${label} is required.`;
  // Count code points (like Postgres char_length), not UTF-16 units.
  if ([...value].length > max) {
    return `${label} must be ${max} characters or fewer.`;
  }
  return undefined;
}

export type DeckInput = { name: string };

export function validateDeckInput(raw: {
  name?: unknown;
}): ValidationResult<DeckInput> {
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const error = checkText(name, "Name", DECK_NAME_MAX);
  if (error) return { ok: false, errors: { name: error } };
  return { ok: true, value: { name } };
}

export type CardInput = { front: string; back: string };

export function validateCardInput(raw: {
  front?: unknown;
  back?: unknown;
}): ValidationResult<CardInput> {
  const front = typeof raw.front === "string" ? raw.front.trim() : "";
  const back = typeof raw.back === "string" ? raw.back.trim() : "";
  const errors: Partial<Record<keyof CardInput, string>> = {};
  const frontError = checkText(front, "Front", CARD_TEXT_MAX);
  const backError = checkText(back, "Back", CARD_TEXT_MAX);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;
  if (frontError || backError) return { ok: false, errors };
  return { ok: true, value: { front, back } };
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// True for the canonical 8-4-4-4-12 hex form that Postgres returns for ids.
export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}

export type StudyOrderFields = {
  box: number;
  lastReviewedAt: string | null;
  createdAt: string;
};

// Never-reviewed (null) sorts before any review time.
function reviewTime(lastReviewedAt: string | null): number {
  return lastReviewedAt === null ? -Infinity : Date.parse(lastReviewedAt);
}

/**
 * A new array of the cards in study order: box ascending; within a box,
 * never-reviewed first, then oldest review, then oldest card. Times are
 * compared as instants, not as text. Does not change its input.
 */
export function orderForStudy<T extends StudyOrderFields>(
  cards: readonly T[],
): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      compareTimes(reviewTime(a.lastReviewedAt), reviewTime(b.lastReviewedAt)) ||
      compareTimes(Date.parse(a.createdAt), Date.parse(b.createdAt)),
  );
}

// Plain subtraction gives NaN for -Infinity - -Infinity, so compare instead.
function compareTimes(a: number, b: number): number {
  return a < b ? -1 : a > b ? 1 : 0;
}
