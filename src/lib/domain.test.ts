import { describe, expect, it } from "vitest";
import { isUuid, validateCardInput, validateDeckInput } from "./domain";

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

describe("validateCardInput", () => {
  it("rejects a missing front and back, reporting both errors together", () => {
    const result = validateCardInput({});
    expect(result).toEqual({
      ok: false,
      errors: { front: "Front is required.", back: "Back is required." },
    });
  });

  it.each(["", "   ", "\t\n "])("rejects a blank front %j", (front) => {
    expect(validateCardInput({ front, back: "answer" })).toEqual({
      ok: false,
      errors: { front: "Front is required." },
    });
  });

  it.each(["", "   ", "\t\n "])("rejects a blank back %j", (back) => {
    expect(validateCardInput({ front: "question", back })).toEqual({
      ok: false,
      errors: { back: "Back is required." },
    });
  });

  it("accepts a card and returns both fields trimmed", () => {
    expect(validateCardInput({ front: "  hola ", back: "\thello\n" })).toEqual({
      ok: true,
      value: { front: "hola", back: "hello" },
    });
  });

  it("accepts 200 characters on each side after trimming", () => {
    const twoHundred = "a".repeat(200);
    expect(
      validateCardInput({ front: ` ${twoHundred} `, back: twoHundred }),
    ).toEqual({ ok: true, value: { front: twoHundred, back: twoHundred } });
  });

  it("counts characters, not UTF-16 units (200 emoji accepted)", () => {
    const emoji = "😀".repeat(200);
    expect(validateCardInput({ front: emoji, back: emoji })).toEqual({
      ok: true,
      value: { front: emoji, back: emoji },
    });
  });

  it("rejects 201 characters on either side, reporting both errors", () => {
    expect(
      validateCardInput({ front: "a".repeat(201), back: "b".repeat(201) }),
    ).toEqual({
      ok: false,
      errors: {
        front: "Front must be 200 characters or fewer.",
        back: "Back must be 200 characters or fewer.",
      },
    });
  });

  it("reports a blank front and a too-long back together", () => {
    expect(validateCardInput({ front: " ", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: {
        front: "Front is required.",
        back: "Back must be 200 characters or fewer.",
      },
    });
  });
});

describe("isUuid", () => {
  it.each([
    "3f2b8c1e-9a4d-4e2f-8b1a-2c3d4e5f6a7b",
    "3F2B8C1E-9A4D-4E2F-8B1A-2C3D4E5F6A7B",
  ])("accepts %s", (id) => {
    expect(isUuid(id)).toBe(true);
  });

  it.each([
    "",
    "abc",
    "123",
    "3f2b8c1e-9a4d-4e2f-8b1a-2c3d4e5f6a7",
    "3f2b8c1e-9a4d-4e2f-8b1a-2c3d4e5f6a7bb",
    "3f2b8c1e9a4d4e2f8b1a2c3d4e5f6a7b",
    "zf2b8c1e-9a4d-4e2f-8b1a-2c3d4e5f6a7b",
    " 3f2b8c1e-9a4d-4e2f-8b1a-2c3d4e5f6a7b",
  ])("rejects %j", (id) => {
    expect(isUuid(id)).toBe(false);
  });
});
