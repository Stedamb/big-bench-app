import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import VisitedButton from "@/components/blocks/VisitedButton";
import NavigationButtons from "@/components/blocks/NavigationButtons";
import { BenchNumber, benchPlace } from "@/components/blocks/BenchHeader";
import type { Bench } from "@/hooks/useBenches";

interface BenchVaultProps {
  bench: Bench | null;
  visited: boolean;
  onClose: () => void;
  onToggleVisited: () => void;
}

/** Bottom sheet with the essentials for deciding whether to go: what, where, how. */
const BenchVault = ({ bench, visited, onClose, onToggleVisited }: BenchVaultProps) => (
  <Drawer open={!!bench} onOpenChange={(open) => !open && onClose()}>
    <DrawerContent className="mx-auto max-w-xl pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      {bench && (
        <div className="overflow-y-auto px-5 pt-3 sm:px-7">
          <div className="flex items-center justify-between">
            <BenchNumber bench={bench} />
            <DrawerClose asChild>
              <Button variant="ghost" size="icon" className="-mr-2 size-11" aria-label="Chiudi">
                <X aria-hidden />
              </Button>
            </DrawerClose>
          </div>

          <DrawerTitle className="mt-2 font-display text-3xl font-normal leading-tight text-balance sm:text-4xl">
            {bench.name}
          </DrawerTitle>
          <DrawerDescription className="mt-1 text-base">{benchPlace(bench)}</DrawerDescription>

          <div className="mt-6 grid gap-2">
            <VisitedButton
              key={bench.id}
              visited={visited}
              onToggleVisited={onToggleVisited}
              className="h-12 w-full"
            />
            <NavigationButtons lat={bench.lat} lng={bench.lng} />
            <Button asChild variant="ghost" size="lg">
              <Link to={`/bench/${bench.id}`}>
                Timbri, recensioni e dettagli <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </DrawerContent>
  </Drawer>
);

export default BenchVault;
