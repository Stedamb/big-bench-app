import ReviewItem from "@/components/blocks/ReviewItem";
import { Skeleton } from "@/components/ui/skeleton";
import { useGoogleReviews } from "@/hooks/useGoogleReviews";

const GoogleReviews = ({ benchId }: { benchId: number }) => {
  const { data: reviews = [], isLoading } = useGoogleReviews(benchId);

  // No section at all when Google has nothing for this bench.
  if (!isLoading && reviews.length === 0) return null;

  return (
    <section aria-labelledby="google-reviews" aria-busy={isLoading}>
      <h2 id="google-reviews" className="text-2xl">Recensioni da Google</h2>
      <div className="mt-2 divide-y divide-border">
        {isLoading
          ? [0, 1, 2].map((i) => (
              <div key={i} className="flex gap-3 py-5">
                <Skeleton className="size-10 shrink-0 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            ))
          : reviews.map((r) => (
              <ReviewItem
                key={r.id}
                author={r.author_name}
                avatarUrl={r.author_photo_url}
                when={r.relative_time}
                rating={r.rating}
                content={r.content}
              />
            ))}
      </div>
      <p className="text-sm text-muted-foreground">Powered by Google</p>
    </section>
  );
};

export default GoogleReviews;
