import type { CachedGoogleReview } from "@/hooks/useGoogleReviews";
import type { GuestbookPost } from "@/hooks/useGuestbook";

export interface TimelineEntry {
  id: string;
  source: "guestbook" | "google";
  author: string;
  avatarUrl: string | null;
  when: string | null;
  timestamp: number;
  rating: number | null;
  content: string | null;
  benchId: number;
  benchName: string;
  photos: { id: string; image_url: string }[];
}

/** Undated entries sort last instead of poisoning the comparison with NaN. */
const toTimestamp = (date: string | null) => (date ? Date.parse(date) || 0 : 0);

export const buildTimeline = (
  posts: GuestbookPost[],
  reviews: CachedGoogleReview[],
): TimelineEntry[] =>
  [
    ...posts.map((p): TimelineEntry => ({
      id: p.id,
      source: "guestbook",
      author: p.profiles?.display_name ?? "Esploratore anonimo",
      avatarUrl: p.profiles?.avatar_url ?? null,
      when: new Date(p.created_at).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" }),
      timestamp: toTimestamp(p.created_at),
      rating: p.rating,
      content: p.content,
      benchId: p.bench_id,
      benchName: p.benches?.name ?? `Panchina n. ${p.bench_id}`,
      photos: p.community_post_images,
    })),
    ...reviews.map((r): TimelineEntry => ({
      id: r.id,
      source: "google",
      author: r.author_name,
      avatarUrl: r.author_photo_url,
      when: r.relative_time,
      timestamp: toTimestamp(r.published_at),
      rating: r.rating,
      content: r.content,
      benchId: r.bench_id,
      benchName: r.benches?.name ?? `Panchina n. ${r.bench_id}`,
      photos: [],
    })),
  ].sort((a, b) => b.timestamp - a.timestamp);
