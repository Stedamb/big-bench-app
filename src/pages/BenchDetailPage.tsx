import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { MapContainer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowLeft, Map as MapIcon, PenLine, RotateCw } from "lucide-react";
import BaseTileLayer from "@/components/blocks/BaseTileLayer";
import { BenchNumber, BenchPlace } from "@/components/blocks/BenchHeader";
import GoogleReviews from "@/components/blocks/GoogleReviews";
import NavigationButtons from "@/components/blocks/NavigationButtons";
import NewPostDialog from "@/components/blocks/NewPostDialog";
import ReviewItem from "@/components/blocks/ReviewItem";
import StampLocations from "@/components/blocks/StampLocations";
import { Stars } from "@/components/blocks/Stars";
import VisitedButton from "@/components/blocks/VisitedButton";
import { PageLoader } from "@/components/layout/AppShell";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";
import { useBench } from "@/hooks/useBenches";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useGuestbook } from "@/hooks/useGuestbook";
import { useVisitedBenches } from "@/hooks/useVisitedBenches";
import { benchIcon } from "@/lib/benchIcon";

const formatCoordinate = (value: number, positive: string, negative: string) =>
  `${Math.abs(value).toFixed(4)}° ${value >= 0 ? positive : negative}`;

const BenchDetailPage = () => {
  const { id } = useParams();
  const numericId = id && /^\d+$/.test(id) ? Number(id) : undefined;
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { data: bench, isLoading, isError, refetch } = useBench(numericId);
  const { visitedSet, toggleVisited } = useVisitedBenches();
  const { posts, isLoading: isLoadingPosts } = useGuestbook(numericId, numericId !== undefined);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  useDocumentTitle(bench?.name);

  if (isLoading) return <PageLoader />;

  if (!bench) {
    return (
      <main className="container grid flex-1 place-items-center py-20 text-center">
        <div className="max-w-sm">
          <h1 className="mb-3 text-4xl">{isError ? "Panchina non caricata" : "Panchina non trovata"}</h1>
          <p className="mb-6 text-muted-foreground">
            {isError
              ? "Controlla la connessione, poi riprova."
              : "Nel nostro registro non c'è una panchina con questo numero."}
          </p>
          {isError ? (
            <Button size="lg" onClick={() => refetch()}><RotateCw aria-hidden /> Riprova</Button>
          ) : (
            <Button asChild size="lg"><Link to="/">Torna alla mappa</Link></Button>
          )}
        </div>
      </main>
    );
  }

  const photos = posts.flatMap((post) =>
    post.community_post_images.map((image) => ({
      ...image,
      author: post.profiles?.display_name ?? "un esploratore",
    })),
  );
  const messages = posts.filter((post) => post.content || post.rating);
  const ratings = messages.flatMap((post) => post.rating ?? []);
  const average = ratings.reduce((sum, r) => sum + r, 0) / ratings.length;

  const openDialog = () => {
    if (user) setIsDialogOpen(true);
    else navigate("/auth", { state: { from: location.pathname } });
  };

  return (
    <>
      <main className="flex-1">
        <header className="border-b border-border bg-card">
          <div className="container px-5 pt-4 pb-8 sm:px-8 sm:pb-12">
            <Link
              to="/"
              className="-ml-2 mb-4 inline-flex h-11 items-center gap-1.5 rounded-lg px-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft aria-hidden className="size-4" /> Mappa
            </Link>
            <div>
              <BenchNumber bench={bench} className="h-8 text-base" />
            </div>
            <h1 className="mt-4 max-w-4xl text-4xl text-balance sm:text-5xl lg:text-6xl">{bench.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
              <BenchPlace bench={bench} className="text-lg" />
              {ratings.length > 0 && (
                <p className="flex items-center gap-2">
                  <Stars value={Math.round(average)} className="size-4" />
                  <span className="font-medium tabular-nums">{average.toFixed(1).replace(".", ",")}</span>
                  <span className="text-muted-foreground">dal Guestbook</span>
                </p>
              )}
            </div>
          </div>
        </header>

        <div className="container grid gap-12 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16 lg:py-12">
          {/* First in the DOM so on phones the actions come before the reviews. */}
          <aside className="space-y-3 lg:order-2">
            <VisitedButton
              key={bench.id}
              visited={visitedSet.has(bench.id)}
              onToggleVisited={() => toggleVisited(bench.id)}
              className="h-12 w-full text-base"
            />
            <NavigationButtons lat={bench.lat} lng={bench.lng} />
            <div className="isolate h-56 overflow-hidden rounded-xl border border-border">
              <MapContainer
                key={bench.id}
                center={[bench.lat, bench.lng]}
                zoom={12}
                scrollWheelZoom={false}
                dragging={false}
                doubleClickZoom={false}
                zoomControl={false}
                keyboard={false}
                className="size-full"
              >
                <BaseTileLayer />
                <Marker
                  position={[bench.lat, bench.lng]}
                  icon={benchIcon(bench.colors, visitedSet.has(bench.id))}
                  interactive={false}
                  keyboard={false}
                />
              </MapContainer>
            </div>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground tabular-nums">
                {formatCoordinate(bench.lat, "N", "S")}, {formatCoordinate(bench.lng, "E", "O")}
              </span>
              <Button asChild variant="ghost" className="h-11">
                <Link to="/" state={{ selectBenchId: bench.id }}>
                  <MapIcon aria-hidden /> Vedi sulla mappa
                </Link>
              </Button>
            </div>
          </aside>

          <div className="min-w-0 space-y-14 lg:order-1">
            {bench.stamp_locations.length > 0 && <StampLocations locations={bench.stamp_locations} />}

            {photos.length > 0 && (
              <section aria-labelledby="photos">
                <h2 id="photos" className="text-2xl">Fotografie</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {photos.map((photo) => (
                    <img
                      key={photo.id}
                      src={photo.image_url}
                      alt={`${bench.name}, foto di ${photo.author}`}
                      loading="lazy"
                      className="aspect-square w-full rounded-lg bg-muted object-cover"
                    />
                  ))}
                </div>
              </section>
            )}

            <section aria-labelledby="guestbook" aria-busy={isLoadingPosts}>
              <div className="flex items-center justify-between gap-4">
                <h2 id="guestbook" className="text-2xl">Guestbook</h2>
                {messages.length > 0 && (
                  <Button variant="outline" className="h-11" onClick={openDialog}>
                    <PenLine aria-hidden /> Lascia un messaggio
                  </Button>
                )}
              </div>
              {isLoadingPosts ? (
                <Skeleton className="mt-4 h-28 w-full" />
              ) : messages.length > 0 ? (
                <div className="mt-2 divide-y divide-border">
                  {messages.map((post) => (
                    <ReviewItem
                      key={post.id}
                      author={post.profiles?.display_name ?? "Esploratore anonimo"}
                      avatarUrl={post.profiles?.avatar_url}
                      when={new Date(post.created_at).toLocaleDateString("it-IT", { month: "long", year: "numeric" })}
                      rating={post.rating}
                      content={post.content}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-4 rounded-xl bg-secondary p-6">
                  <p className="max-w-prose">
                    Nessuno ha ancora firmato qui. Com'era la vista? Racconta la salita a chi verrà dopo di te.
                  </p>
                  <Button className="mt-4 h-11" onClick={openDialog}>
                    <PenLine aria-hidden /> Lascia la prima firma
                  </Button>
                </div>
              )}
            </section>

            <GoogleReviews benchId={bench.id} />
          </div>
        </div>
      </main>
      <Footer />

      <NewPostDialog
        benchId={bench.id}
        benchName={bench.name}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </>
  );
};

export default BenchDetailPage;
