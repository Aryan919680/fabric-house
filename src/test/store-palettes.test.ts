import { describe, expect, it } from "vitest";

import { storePalettes } from "@/lib/store-palettes";

describe("store color templates", () => {
  it("keeps Garden party as the only clothing-store palette", () => {
    expect(storePalettes).toHaveLength(1);
    expect(storePalettes[0]?.id).toBe("garden-party");
  });

  it("uses the requested 60/30/10 color mix in every template", () => {
    for (const palette of storePalettes) {
      expect(palette.mix).toEqual([60, 30, 10]);
    }
  });
});