import { describe, expect, it } from "vitest";
import { makeBench } from "@/test/factories";
import { filterBenches } from "./filterBenches";
import { completionPercentage, progressBy, suggestNext } from "./passport";
import { buildTimeline } from "./timeline";

const benches = [
  makeBench({ id: 1, name: "Clavesana" }),
  makeBench({ id: 10, name: "Forlì", region: "Emilia-Romagna", lat: 44.22, lng: 12.04 }),
  makeBench({ id: 100, name: "Arbroath", region: null, country: "UK", lat: 56.5, lng: -2.6 }),
];
const ids = (list: { id: number }[]) => list.map((b) => b.id);
const all = { search: "", country: "all", region: "all" };

describe("filterBenches", () => {
  it("ignores accents and case", () =>
    expect(ids(filterBenches(benches, { ...all, search: "FORLI" }))).toEqual([10]));
  it("matches numbers exactly, so 1 is not 10 or 100", () =>
    expect(ids(filterBenches(benches, { ...all, search: "1" }))).toEqual([1]));
  it("finds a region by its Italian name", () =>
    expect(ids(filterBenches(benches, { ...all, search: "piemonte" }))).toEqual([1]));
  it("combines country and region", () =>
    expect(ids(filterBenches(benches, { ...all, country: "UK", region: "Piedmont" }))).toEqual([]));
});

describe("passport", () => {
  it("never rounds progress to a misleading 0 or 100", () => {
    expect(completionPercentage(1, 461)).toBe(1);
    expect(completionPercentage(460, 461)).toBe(99);
    expect(completionPercentage(461, 461)).toBe(100);
    expect(completionPercentage(0, 0)).toBe(0);
  });
  it("does not count benches without a region as a region", () =>
    expect(progressBy(benches, new Set([100]), (b) => b.region).map((g) => g.key)).not.toContain(null));
  it("suggests the closest unvisited bench first", () =>
    expect(ids(suggestNext(benches, new Set([1]), 2))).toEqual([10, 100]));
});

describe("buildTimeline", () => {
  const review = (id: string, published_at: string | null) => ({
    id, published_at, bench_id: 1, author_name: "Ada", author_photo_url: null,
    rating: 5, content: null, relative_time: null, benches: null,
  });
  it("sorts newest first and undated entries last", () =>
    expect(
      buildTimeline([], [review("none", null), review("old", "2024-01-01"), review("new", "2026-01-01")]).map((e) => e.id),
    ).toEqual(["new", "old", "none"]));
});
