import { describe, expect, it } from "vitest";
import { nextBox } from "./domain";

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 5],
  ])("a correct answer in box %i moves the card to box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it.each([1, 2, 3, 4, 5])(
    "a wrong answer in box %i sends the card back to box 1",
    (box) => {
      expect(nextBox(box, false)).toBe(1);
    },
  );
});
