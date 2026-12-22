import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import VisitedButton from "@/components/blocks/VisitedButton";
import { BenchNumber, BenchPlace } from "@/components/blocks/BenchHeader";
import type { Bench } from "@/hooks/useBenches";
import { useHaptics } from "@/lib/haptics";

interface BenchPopupProps {
  bench: Bench;
  visited: boolean;
  onToggleVisited: () => void;
  onViewDetail: () => void;
}

const BenchPopup = ({ bench, visited, onToggleVisited, onViewDetail }: BenchPopupProps) => {
  const { playHaptic } = useHaptics();

  return (
    <div className="w-72 p-4">
      <BenchNumber bench={bench} />
      <h2 className="mt-3 font-display text-xl leading-tight text-balance">{bench.name}</h2>
      <BenchPlace bench={bench} className="mt-1 text-sm" />

      <div className="mt-4 grid gap-2">
        <VisitedButton visited={visited} onToggleVisited={onToggleVisited} className="h-11 w-full" />
        <Button
          variant="outline"
          className="h-11 w-full"
          onClick={() => {
            playHaptic("light");
            onViewDetail();
          }}
        >
          Scopri la panchina <ArrowRight aria-hidden />
        </Button>
      </div>
    </div>
  );
};

export default BenchPopup;
