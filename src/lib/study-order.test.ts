import { describe, expect, it } from "vitest";
import { orderForStudy, type StudyOrderFields } from "./domain";

type TestCard = StudyOrderFields & { id: string };

function card(
  id: string,
  box: number,
  lastReviewedAt: string | null = null,
  createdAt = "2026-01-01T00:00:00+00:00",
): TestCard {
  return { id, box, lastReviewedAt, createdAt };
}

const ids = (cards: { id: string }[]) => cards.map((c) => c.id);

describe("orderForStudy", () => {
  it("puts lower boxes first, with box 5 last", () => {
    const cards = [card("b5", 5), card("b2", 2), card("b1", 1), card("b3", 3)];
    expect(ids(orderForStudy(cards))).toEqual(["b1", "b2", "b3", "b5"]);
  });

  it("puts never-reviewed cards before reviewed ones in the same box", () => {
    const cards = [
      card("reviewed", 2, "2026-02-01T10:00:00+00:00"),
      card("new", 2, null),
    ];
    expect(ids(orderForStudy(cards))).toEqual(["new", "reviewed"]);
  });

  it("puts the oldest review first within a box", () => {
    const cards = [
      card("march", 3, "2026-03-01T00:00:00+00:00"),
      card("january", 3, "2026-01-01T00:00:00+00:00"),
      card("february", 3, "2026-02-01T00:00:00+00:00"),
    ];
    expect(ids(orderForStudy(cards))).toEqual(["january", "february", "march"]);
  });

  it("breaks ties between never-reviewed cards by oldest card first", () => {
    const cards = [
      card("newer", 1, null, "2026-01-02T00:00:00+00:00"),
      card("older", 1, null, "2026-01-01T00:00:00+00:00"),
    ];
    expect(ids(orderForStudy(cards))).toEqual(["older", "newer"]);
  });

  it("breaks ties between equal review times by oldest card first", () => {
    const reviewed = "2026-02-01T10:00:00+00:00";
    const cards = [
      card("newer", 4, reviewed, "2026-01-02T00:00:00+00:00"),
      card("older", 4, reviewed, "2026-01-01T00:00:00+00:00"),
    ];
    expect(ids(orderForStudy(cards))).toEqual(["older", "newer"]);
  });

  it("compares review times as instants, not as text", () => {
    // 12:00 at +05:00 is 07:00 UTC, so it is older than 10:00 UTC.
    const cards = [
      card("ten-utc", 2, "2026-02-01T10:00:00+00:00"),
      card("seven-utc", 2, "2026-02-01T12:00:00+05:00"),
    ];
    expect(ids(orderForStudy(cards))).toEqual(["seven-utc", "ten-utc"]);
  });

  it("returns a new array and leaves the input unchanged", () => {
    const cards = [card("b3", 3), card("b1", 1), card("b2", 2)];
    const before = structuredClone(cards);
    const result = orderForStudy(cards);
    expect(result).not.toBe(cards);
    expect(cards).toEqual(before);
  });

  it("returns an empty array for no cards", () => {
    expect(orderForStudy([])).toEqual([]);
  });
});
