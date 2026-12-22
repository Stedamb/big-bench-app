import { describe, expect, it } from "vitest";
import { benchColors, contrastRatio, DEFAULT_BENCH_COLOR, readableOn } from "./color";

describe("readableOn", () => {
  it.each(["#ffffff", "#000000", "#a22f2d", "#eab308", "#808080", "#3b82f6"])(
    "meets WCAG AA on %s",
    (color) => expect(contrastRatio(color, readableOn(color))).toBeGreaterThanOrEqual(4.5),
  );
});

describe("benchColors", () => {
  it("falls back when a bench has no colours", () =>
    expect(benchColors([])).toEqual({ primary: DEFAULT_BENCH_COLOR, secondary: DEFAULT_BENCH_COLOR }));
  it("ignores anything that is not a hex colour", () =>
    expect(benchColors(['"><script>', "#112233"]).primary).toBe("#112233"));
});
