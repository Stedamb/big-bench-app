import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Check, Map as MapIcon, RotateCw } from "lucide-react";
import { BenchNumber, BenchPlace } from "@/components/blocks/BenchHeader";
import PassportStamp from "@/components/blocks/PassportStamp";
import { PageLoader } from "@/components/layout/AppShell";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useBenches, type Bench } from "@/hooks/useBenches";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useVisitedBenches } from "@/hooks/useVisitedBenches";
import { translateCountry, translateRegion } from "@/lib/constants";
import {
  completionPercentage,
  explorerGrade,
  progressBy,
  suggestNext,
  type GroupProgress,
} from "@/lib/passport";

const NO_BENCHES: Bench[] = [];

const Breakdown = ({ title, groups, translate }: {
  title: string;
  groups: GroupProgress[];
  translate: (key: string) => string;
}) => (
  <section>
    <h2 className="text-2xl">{title}</h2>
    <ul className="mt-4 space-y-3.5">
      {groups.map((group) => (
        <li key={group.key}>
          <div className="mb-1.5 flex justify-between text-sm">
            <span className={group.visited > 0 ? "font-medium" : "text-muted-foreground"}>{translate(group.key)}</span>
            <span className="text-muted-foreground tabular-nums">{group.visited} di {group.total}</span>
          </div>
          <Progress value={(group.visited / group.total) * 100} aria-label={translate(group.key)} />
        </li>
      ))}
    </ul>
  </section>
);

const ProgressPage = () => {
  useDocumentTitle("Passaporto");
  const { visitedSet, toggleVisited, loading: loadingVisits } = useVisitedBenches();
  const { data: benches = NO_BENCHES, isLoading, isError, refetch } = useBenches();

  const visited = useMemo(() => benches.filter((b) => visitedSet.has(b.id)), [benches, visitedSet]);
  const next = useMemo(() => suggestNext(benches, visitedSet, 6), [benches, visitedSet]);
  const regions = useMemo(() => progressBy(benches, visitedSet, (b) => b.region), [benches, visitedSet]);
  const countries = useMemo(() => progressBy(benches, visitedSet, (b) => b.country), [benches, visitedSet]);

  if (isLoading || loadingVisits) return <PageLoader />;

  if (isError) {
    return (
      <main className="container grid flex-1 place-items-center py-20 text-center">
        <div className="max-w-sm">
          <h1 className="mb-3 text-4xl">Passaporto non caricato</h1>
          <p className="mb-6 text-muted-foreground">Controlla la connessione, poi riprova.</p>
          <Button size="lg" onClick={() => refetch()}><RotateCw aria-hidden /> Riprova</Button>
        </div>
      </main>
    );
  }

  const percentage = completionPercentage(visited.length, benches.length);

  return (
    <>
      <main className="container w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <h1 className="text-4xl sm:text-5xl">Il tuo passaporto</h1>
        <p className="mt-3 text-lg">
          <span className="font-medium text-primary">{explorerGrade(percentage)}</span>
          <span className="text-muted-foreground tabular-nums">
            {" "}· {visited.length} di {benches.length} panchine, {percentage}%
          </span>
        </p>
        <Progress value={percentage} aria-label="Completamento" className="mt-5 h-2" />

        <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
          <div className="min-w-0 space-y-14">
            <section>
              <h2 className="text-2xl">Timbri raccolti</h2>
              {visited.length > 0 ? (
                <ul className="-mx-2 mt-5 grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-y-6">
                  {visited.map((bench) => (
                    <li key={bench.id}><PassportStamp bench={bench} /></li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 rounded-xl bg-secondary p-6">
                  <p className="max-w-prose">
                    Il primo timbro ti aspetta. Trova una panchina vicino a te, sali, e segnala come visitata.
                  </p>
                  <Button asChild className="mt-4 h-11">
                    <Link to="/"><MapIcon aria-hidden /> Apri la mappa</Link>
                  </Button>
                </div>
              )}
            </section>

            <section>
              <h2 className="text-2xl">{visited.length > 0 ? "Le più vicine ai tuoi timbri" : "Da dove cominciare"}</h2>
              {next.length > 0 ? (
                <ul className="mt-3 divide-y divide-border">
                  {next.map((bench) => (
                    <li key={bench.id} className="flex items-center gap-3 py-2">
                      <Link to={`/bench/${bench.id}`} className="group flex min-w-0 flex-1 items-center gap-4 rounded-lg py-2">
                        <BenchNumber bench={bench} className="shrink-0" />
                        <span className="min-w-0">
                          <span className="block truncate font-medium group-hover:underline underline-offset-4">{bench.name}</span>
                          <BenchPlace bench={bench} className="text-sm" />
                        </span>
                      </Link>
                      <Button
                        size="icon"
                        variant="outline"
                        className="size-11 shrink-0"
                        onClick={() => toggleVisited(bench.id)}
                        aria-label={`Segna ${bench.name} come visitata`}
                      >
                        <Check aria-hidden />
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-muted-foreground">Le hai visitate tutte. Complimenti!</p>
              )}
            </section>
          </div>

          <aside className="space-y-12">
            <Breakdown title="Regioni" groups={regions} translate={translateRegion} />
            <Breakdown title="Paesi" groups={countries} translate={translateCountry} />
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProgressPage;
