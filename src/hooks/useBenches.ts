import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import {
  dedupeStampLocations,
  parseLocation,
  resolveRegion,
  toPlaceCase,
  type StampLocation,
} from "@/lib/benchData";

type BenchRow = Tables<"benches"> & {
  bench_colors: Pick<Tables<"bench_colors">, "color_hex" | "sort_order">[];
  stamp_locations?: StampLocation[];
};

export interface Bench {
  id: number;
  /** Official bench number. The import stored it as the primary key. */
  number: number;
  name: string;
  /** Place name without the province code. */
  location: string;
  province: string | null;
  region: string | null;
  country: string;
  lat: number;
  lng: number;
  colors: string[];
  stamp_locations: StampLocation[];
}

const STALE_TIME = 1000 * 60 * 5;

const toBench = (row: BenchRow): Bench => {
  const { place, province } = parseLocation(row.location);
  const provinceCode = row.province ?? province;
  return {
    id: row.id,
    number: row.id,
    name: toPlaceCase(row.name),
    location: place,
    province: provinceCode,
    region: resolveRegion(provinceCode, row.region),
    country: row.country,
    lat: row.lat,
    lng: row.lng,
    colors: [...row.bench_colors]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((c) => c.color_hex),
    stamp_locations: dedupeStampLocations(row.stamp_locations ?? []),
  };
};

export const useBenches = () =>
  useQuery({
    queryKey: ["benches"],
    staleTime: STALE_TIME,
    queryFn: async (): Promise<Bench[]> => {
      const { data, error } = await supabase
        .from("benches")
        .select("*, bench_colors (color_hex, sort_order)")
        .order("id");
      if (error) throw error;
      return data.map(toBench);
    },
  });

export const useBench = (id: number | undefined) =>
  useQuery({
    queryKey: ["bench", id],
    enabled: id !== undefined,
    staleTime: STALE_TIME,
    queryFn: async (): Promise<Bench | null> => {
      const { data, error } = await supabase
        .from("benches")
        .select("*, bench_colors (color_hex, sort_order), stamp_locations (*)")
        .eq("id", id!)
        .maybeSingle();
      if (error) throw error;
      return data ? toBench(data) : null;
    },
  });
