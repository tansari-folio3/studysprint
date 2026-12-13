import { describe, expect, it } from "vitest";
import { SITE_NAME } from "./site";

describe("SITE_NAME", () => {
  it("is StudySprint", () => {
    expect(SITE_NAME).toBe("StudySprint");
  });
});
