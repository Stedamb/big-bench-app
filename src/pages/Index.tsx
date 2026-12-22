import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Crosshair, RotateCw } from "lucide-react";
import BenchMap, { type BenchMapHandle } from "@/components/blocks/BenchMap";
import BenchVault from "@/components/blocks/BenchVault";
import MapFilters from "@/components/blocks/MapFilters";
import ProgressTracker from "@/components/blocks/ProgressTracker";
import { Button } from "@/components/ui/button";
import { useBenches, type Bench } from "@/hooks/useBenches";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useVisitedBenches } from "@/hooks/useVisitedBenches";
import { filterBenches, uniqueSorted } from "@/lib/filterBenches";

const NO_BENCHES: Bench[] = [];

const Index = () => {
  useDocumentTitle();
  const { visitedSet, toggleVisited } = useVisitedBenches();
  const { data: benches = NO_BENCHES, isLoading, isError, isFetching, refetch } = useBenches();
  const location = useLocation();
  const navigate = useNavigate();
  const mapRef = useRef<BenchMapHandle>(null);

  const requestedId = (location.state as { selectBenchId?: number } | null)?.selectBenchId;
  const [selectedBench, setSelectedBench] = useState<Bench | null>(null);
  const [openPopupId, setOpenPopupId] = useState<number | null>(requestedId ?? null);

  // "Vedi sulla mappa" passes the bench through router state: consume it once.
  useEffect(() => {
    if (requestedId === undefined) return;
    setOpenPopupId(requestedId);
    navigate(".", { replace: true, state: null });
  }, [requestedId, navigate]);

  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("all");
  const [region, setRegion] = useState("all");

  const filteredBenches = useMemo(
    () => filterBenches(benches, { search, country, region }),
    [benches, search, country, region],
  );
  const countries = useMemo(() => uniqueSorted(benches.map((b) => b.country)), [benches]);
  const regions = useMemo(
    () => uniqueSorted(filterBenches(benches, { search: "", country, region: "all" }).map((b) => b.region)),
    [benches, country],
  );

  return (
    <>
      <main className="flex-1 relative overflow-hidden">
        <h1 className="sr-only">Mappa delle panchine giganti</h1>

        <div className="absolute inset-0 isolate">
          <BenchMap
            ref={mapRef}
            benches={filteredBenches}
            isLoading={isLoading}
            isFiltered={filteredBenches.length < benches.length}
            visitedSet={visitedSet}
            onToggleVisited={toggleVisited}
            onSelectBench={(bench) => {
              setSelectedBench(bench);
              setOpenPopupId(null);
            }}
            openPopupId={openPopupId}
            onPopupClose={(id) => setOpenPopupId((current) => (current === id ? null : current))}
            isDrawerOpen={!!selectedBench}
          />
        </div>

        <div className="absolute inset-x-3 top-3 z-1000 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2">
          <MapFilters
            searchQuery={search}
            onSearchChange={setSearch}
            selectedCountry={country}
            onCountryChange={(value) => {
              setCountry(value);
              setRegion("all");
            }}
            selectedRegion={region}
            onRegionChange={setRegion}
            onReset={() => {
              setSearch("");
              setCountry("all");
              setRegion("all");
            }}
            countries={countries}
            regions={regions}
            totalResults={filteredBenches.length}
            isReady={benches.length > 0}
          />
        </div>

        {isError && benches.length === 0 && (
          <div role="alert" className="absolute inset-0 z-900 grid place-items-center bg-background/80 px-6">
            <div className="max-w-sm rounded-xl border border-border bg-card p-6 text-center shadow-md">
              <h2 className="text-2xl">Le panchine non si caricano</h2>
              <p className="mt-2 mb-5 text-muted-foreground">Controlla la connessione, poi riprova.</p>
              <Button size="lg" onClick={() => refetch()} disabled={isFetching}>
                <RotateCw aria-hidden /> Riprova
              </Button>
            </div>
          </div>
        )}

        <div className="absolute left-4 top-3 z-1000 hidden w-60 xl:block">
          <ProgressTracker visitedSet={visitedSet} benches={benches} />
        </div>

        {!selectedBench && (
          <div className="absolute inset-x-3 bottom-7 z-1000 flex flex-col gap-2 xl:hidden pointer-events-none lg:w-72 *:pointer-events-auto">
            <button
              onClick={() => mapRef.current?.locate()}
              className="grid size-12 place-items-center self-end rounded-full border bg-background shadow-md transition-colors hover:bg-muted lg:hidden"
              aria-label="Trova la mia posizione"
            >
              <Crosshair aria-hidden className="size-5" />
            </button>
            <ProgressTracker visitedSet={visitedSet} benches={benches} />
          </div>
        )}
      </main>

      <BenchVault
        bench={selectedBench}
        visited={!!selectedBench && visitedSet.has(selectedBench.id)}
        onClose={() => setSelectedBench(null)}
        onToggleVisited={() => selectedBench && toggleVisited(selectedBench.id)}
      />
    </>
  );
};

export default Index;
