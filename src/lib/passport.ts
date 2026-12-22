import type { Bench } from "@/hooks/useBenches";

export const explorerGrade = (percentage: number) => {
  if (percentage >= 80) return "Maestro esploratore";
  if (percentage >= 50) return "Esploratore esperto";
  if (percentage >= 25) return "Esploratore";
  if (percentage > 0) return "Esploratore alle prime armi";
  return "Passaporto ancora vuoto";
};

/** Never rounds a first visit down to zero, nor an incomplete collection up to 100. */
export const completionPercentage = (visited: number, total: number) => {
  if (total === 0 || visited === 0) return 0;
  if (visited >= total) return 100;
  return Math.min(99, Math.max(1, Math.round((visited / total) * 100)));
};

export interface GroupProgress {
  key: string;
  visited: number;
  total: number;
}

/** Visited/total per group, furthest along first. Benches without a key are skipped. */
export const progressBy = (
  benches: Bench[],
  visited: Set<number>,
  key: (bench: Bench) => string | null,
): GroupProgress[] => {
  const groups = new Map<string, GroupProgress>();
  for (const bench of benches) {
    const name = key(bench);
    if (!name) continue;
    const group = groups.get(name) ?? { key: name, visited: 0, total: 0 };
    group.total += 1;
    if (visited.has(bench.id)) group.visited += 1;
    groups.set(name, group);
  }
  return [...groups.values()].sort((a, b) => b.visited - a.visited || b.total - a.total);
};

const squaredDistance = (a: Bench, b: Bench) => {
  const dLat = a.lat - b.lat;
  const dLng = (a.lng - b.lng) * Math.cos((a.lat * Math.PI) / 180);
  return dLat * dLat + dLng * dLng;
};

/** Unvisited benches closest to any visited one; by bench number for an empty passport. */
export const suggestNext = (benches: Bench[], visited: Set<number>, limit: number): Bench[] => {
  const seen = benches.filter((b) => visited.has(b.id));
  const open = benches.filter((b) => !visited.has(b.id));
  if (seen.length === 0) return open.slice(0, limit);
  return open
    .map((bench) => ({ bench, distance: Math.min(...seen.map((s) => squaredDistance(bench, s))) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit)
    .map(({ bench }) => bench);
};
