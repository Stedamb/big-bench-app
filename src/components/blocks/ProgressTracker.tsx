import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import type { Bench } from "@/hooks/useBenches";

interface ProgressTrackerProps {
  visitedSet: Set<number>;
  benches: Bench[];
}

/** Running total on the map; opens the passport, where the full breakdown lives. */
const ProgressTracker = ({ visitedSet, benches }: ProgressTrackerProps) => {
  const total = benches.length;
  const visited = useMemo(
    () => benches.filter((b) => visitedSet.has(b.id)).length,
    [benches, visitedSet],
  );

  if (total === 0) return null;

  return (
    <Link
      to="/progress"
      className="block rounded-xl border border-border bg-background/95 px-4 py-3 shadow-md transition-colors hover:bg-muted"
    >
      <span className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium">Il tuo passaporto</span>
        <span className="flex items-center gap-1 text-muted-foreground tabular-nums">
          {visited} di {total}
          <ChevronRight aria-hidden className="size-4" />
        </span>
      </span>
      <Progress value={(visited / total) * 100} aria-label="Panchine visitate" className="h-1.5" />
    </Link>
  );
};

export default ProgressTracker;
