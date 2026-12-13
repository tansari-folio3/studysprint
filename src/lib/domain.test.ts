import { describe, expect, it } from "vitest";
import { validateDeckInput } from "./domain";

describe("validateDeckInput", () => {
  it("rejects a missing name", () => {
    const result = validateDeckInput({});
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.name).toBeTruthy();
  });

  it.each(["", "   ", "\t\n "])("rejects a blank name %j", (name) => {
    const result = validateDeckInput({ name });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.name).toBe("Name is required.");
  });

  it("accepts a name and returns it trimmed", () => {
    expect(validateDeckInput({ name: "  Spanish verbs  " })).toEqual({
      ok: true,
      value: { name: "Spanish verbs" },
    });
  });

  it("accepts 100 characters after trimming", () => {
    const hundred = "a".repeat(100);
    expect(validateDeckInput({ name: `  ${hundred}  ` })).toEqual({
      ok: true,
      value: { name: hundred },
    });
  });

  it("counts characters, not UTF-16 units (100 emoji accepted)", () => {
    const emoji = "😀".repeat(100);
    expect(validateDeckInput({ name: emoji })).toEqual({
      ok: true,
      value: { name: emoji },
    });
  });

  it("rejects 101 characters", () => {
    const result = validateDeckInput({ name: "a".repeat(101) });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.name).toBe("Name must be 100 characters or fewer.");
    }
  });
});
