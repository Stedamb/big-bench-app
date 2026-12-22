import type { Bench } from "@/hooks/useBenches";

export const makeBench = (overrides: Partial<Bench> = {}): Bench => ({
  id: 1,
  number: overrides.id ?? 1,
  name: "Clavesana",
  location: "Clavesana",
  province: "CN",
  region: "Piedmont",
  country: "Italy",
  lat: 44.48,
  lng: 7.92,
  colors: ["#a22f2d"],
  stamp_locations: [],
  ...overrides,
});
