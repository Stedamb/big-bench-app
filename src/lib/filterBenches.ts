import type { Bench } from "@/hooks/useBenches";
import { translateRegion } from "@/lib/constants";

export interface BenchFilters {
  search: string;
  country: string;
  region: string;
}

const fold = (value: string) =>
  value.normalize("NFD").replace(/\p{M}/gu, "").replace(/’/g, "'").toLowerCase();

/** Accent-insensitive match on name, place, region or exact bench number. */
export const filterBenches = (benches: Bench[], { search, country, region }: BenchFilters) => {
  const query = fold(search.trim());
  const isNumber = /^\d+$/.test(query);

  return benches.filter((bench) => {
    if (country !== "all" && bench.country !== country) return false;
    if (region !== "all" && bench.region !== region) return false;
    if (!query) return true;
    if (isNumber) return bench.number === Number(query);
    return [bench.name, bench.location, translateRegion(bench.region)].some((field) =>
      fold(field).includes(query),
    );
  });
};

export const uniqueSorted = (values: (string | null)[]) =>
  [...new Set(values.filter((v): v is string => !!v))].sort();
