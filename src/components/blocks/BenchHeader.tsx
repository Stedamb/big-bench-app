import { MapPin } from "lucide-react";
import type { Bench } from "@/hooks/useBenches";
import { benchColors, readableOn } from "@/lib/color";
import { translateCountry, translateRegion } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Bench number on a swatch of the bench's own colours. */
export const BenchNumber = ({ bench, className }: { bench: Bench; className?: string }) => {
  const { primary, secondary } = benchColors(bench.colors);
  return (
    <span className={cn("inline-flex h-7 overflow-hidden rounded-md text-sm", className)}>
      <span
        className="flex items-center px-2.5 font-medium tabular-nums"
        style={{ backgroundColor: primary, color: readableOn(primary) }}
      >
        N. {bench.number}
      </span>
      {secondary !== primary && (
        <span aria-hidden className="w-3" style={{ backgroundColor: secondary }} />
      )}
    </span>
  );
};

/** "Piemonte (CN)", adding the place only when it differs from the bench name. */
export const benchPlace = (bench: Bench) => {
  const area = bench.region ? translateRegion(bench.region) : translateCountry(bench.country);
  const province = bench.province ? ` (${bench.province})` : "";
  return bench.location === bench.name
    ? `${area}${province}`
    : `${bench.location}, ${area}${province}`;
};

export const BenchPlace = ({ bench, className }: { bench: Bench; className?: string }) => (
  <span className={cn("flex items-center gap-1.5 text-muted-foreground", className)}>
    <MapPin aria-hidden className="size-[1em] shrink-0" />
    <span className="min-w-0 truncate">{benchPlace(bench)}</span>
  </span>
);
