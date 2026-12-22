import { useMemo } from "react";
import { Link } from "react-router-dom";
import { MapPin, RotateCw } from "lucide-react";
import { Stars } from "@/components/blocks/Stars";
import Footer from "@/components/layout/Footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useCachedGoogleReviews } from "@/hooks/useGoogleReviews";
import { useGuestbook } from "@/hooks/useGuestbook";
import { buildTimeline, type TimelineEntry } from "@/lib/timeline";
import { cn } from "@/lib/utils";

const MAX_PHOTOS = 4;

const PhotoGrid = ({ entry }: { entry: TimelineEntry }) => {
  const shown = entry.photos.slice(0, MAX_PHOTOS);
  const hidden = entry.photos.length - shown.length;
  return (
    <div className={cn("mt-4 grid gap-1 overflow-hidden rounded-lg", shown.length > 1 && "grid-cols-2")}>
      {shown.map((photo, i) => (
        <div key={photo.id} className={cn("relative", shown.length === 3 && i === 0 && "col-span-2")}>
          <img
            src={photo.image_url}
            alt={`${entry.benchName}, foto di ${entry.author}`}
            loading="lazy"
            className={cn("w-full bg-muted object-cover", shown.length === 1 || (shown.length === 3 && i === 0) ? "aspect-4/3" : "aspect-square")}
          />
          {hidden > 0 && i === shown.length - 1 && (
            <span className="absolute inset-0 grid place-items-center bg-black/55 text-xl font-medium text-white">
              +{hidden}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

const Entry = ({ entry }: { entry: TimelineEntry }) => (
  <article className="py-7">
    <div className="flex items-center gap-3">
      <Avatar className="size-11 shrink-0">
        <AvatarImage src={entry.avatarUrl ?? undefined} alt="" referrerPolicy="no-referrer" />
        <AvatarFallback className="bg-secondary text-sm font-medium text-secondary-foreground">
          {entry.author.slice(0, 2).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-sans text-base font-medium tracking-normal">{entry.author}</h3>
        <p className="text-sm text-muted-foreground">
          {entry.when}
          {entry.source === "google" && " · Powered by Google"}
        </p>
      </div>
      {entry.rating != null && <Stars value={entry.rating} />}
    </div>
    {entry.content && (
      <p className="mt-3 max-w-[68ch] whitespace-pre-line leading-relaxed text-pretty wrap-anywhere">{entry.content}</p>
    )}
    {entry.photos.length > 0 && <PhotoGrid entry={entry} />}
    <Link
      to={`/bench/${entry.benchId}`}
      className="mt-2 -ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-primary hover:underline underline-offset-4"
    >
      <MapPin aria-hidden className="size-4 shrink-0" /> {entry.benchName}
    </Link>
  </article>
);

const Guestbook = () => {
  useDocumentTitle("Guestbook");
  const { posts, isLoading, isError, refetch } = useGuestbook();
  // Cached reviews only: this never triggers a Google API call.
  const { data: googleReviews } = useCachedGoogleReviews();
  const timeline = useMemo(() => buildTimeline(posts, googleReviews ?? []), [posts, googleReviews]);

  return (
    <>
      <main className="container w-full max-w-3xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <h1 className="text-4xl sm:text-5xl">Guestbook</h1>
        <p className="mt-3 max-w-prose text-lg text-muted-foreground">
          I racconti di chi ci è salito, dal nostro registro e da Google.
        </p>

        <div className="mt-6 divide-y divide-border border-t border-border" aria-busy={isLoading}>
          {isLoading ? (
            [0, 1, 2].map((i) => (
              <div key={i} className="flex gap-3 py-7">
                <Skeleton className="size-11 shrink-0 rounded-full" />
                <div className="flex-1 space-y-3">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-16 w-full" />
                </div>
              </div>
            ))
          ) : timeline.length > 0 ? (
            timeline.map((entry) => <Entry key={`${entry.source}-${entry.id}`} entry={entry} />)
          ) : (
            <div className="py-12">
              <h2 className="text-2xl">{isError ? "Il Guestbook non si carica" : "Pagine ancora bianche"}</h2>
              <p className="mt-2 mb-5 text-muted-foreground">
                {isError
                  ? "Controlla la connessione, poi riprova."
                  : "Scegli una panchina dalla mappa e lascia il primo messaggio."}
              </p>
              {isError ? (
                <Button size="lg" onClick={() => refetch()}><RotateCw aria-hidden /> Riprova</Button>
              ) : (
                <Button asChild size="lg"><Link to="/">Apri la mappa</Link></Button>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Guestbook;
