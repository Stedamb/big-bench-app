import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toPlaceCase } from "@/lib/benchData";

const BUCKET = "bench-photos";
const FEED_LIMIT = 100;

// Mirrors the limits enforced by the storage bucket and the posts table.
export const MAX_IMAGES = 6;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_CONTENT_LENGTH = 2000;
const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};
export const ACCEPTED_IMAGE_TYPES = Object.keys(EXTENSIONS).join(",");

export interface GuestbookPost {
  id: string;
  bench_id: number;
  content: string | null;
  rating: number | null;
  created_at: string;
  profiles: { display_name: string | null; avatar_url: string | null } | null;
  benches: { name: string } | null;
  community_post_images: { id: string; image_url: string }[];
}

interface NewPost {
  benchId: number;
  content?: string;
  rating?: number;
  imageFiles?: File[];
}

class GuestbookError extends Error {}

/** Returns the reason a selection can't be uploaded, or null when it is fine. */
export const validateImages = (files: File[]): string | null => {
  if (files.length > MAX_IMAGES) return `Puoi caricare al massimo ${MAX_IMAGES} foto per messaggio.`;
  const unsupported = files.find((f) => !(f.type in EXTENSIONS));
  if (unsupported) return `"${unsupported.name}" non è supportato: usa JPG, PNG, WebP o GIF.`;
  const tooBig = files.find((f) => f.size > MAX_IMAGE_BYTES);
  if (tooBig) return `"${tooBig.name}" supera i 5 MB: scegline una versione più leggera.`;
  return null;
};

const removeImages = async (paths: string[]) => {
  if (paths.length > 0) await supabase.storage.from(BUCKET).remove(paths);
};

/** Uploads every file or none: a partial failure removes what already went up. */
const uploadImages = async (files: File[]): Promise<string[]> => {
  const results = await Promise.all(
    files.map(async (file) => {
      const path = `community/${crypto.randomUUID()}.${EXTENSIONS[file.type]}`;
      const { error } = await supabase.storage.from(BUCKET).upload(path, file);
      return { path, error };
    }),
  );
  const uploaded = results.filter((r) => !r.error).map((r) => r.path);
  if (uploaded.length < files.length) {
    await removeImages(uploaded);
    throw new GuestbookError("Caricamento delle foto non riuscito. Riprova tra poco.");
  }
  return uploaded;
};

const createGuestbookPost = async (userId: string, post: NewPost) => {
  // Images go first, so a failed upload never leaves a post row that blocks
  // retries through the one-review-per-bench constraint.
  const paths = await uploadImages(post.imageFiles ?? []);

  const { data, error } = await supabase
    .from("community_posts")
    .insert({
      user_id: userId,
      bench_id: post.benchId,
      content: post.content || null,
      rating: post.rating ?? null,
    })
    .select("id")
    .single();

  if (error) {
    await removeImages(paths);
    throw new GuestbookError(
      error.code === "23505"
        ? "Hai già lasciato un messaggio per questa panchina."
        : "Pubblicazione non riuscita. Riprova tra poco.",
    );
  }

  if (paths.length === 0) return;

  const { error: imagesError } = await supabase.from("community_post_images").insert(
    paths.map((path) => ({
      post_id: data.id,
      image_url: supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl,
      storage_path: path,
    })),
  );
  if (imagesError) {
    await Promise.all([
      supabase.from("community_posts").delete().eq("id", data.id),
      removeImages(paths),
    ]);
    throw new GuestbookError("Pubblicazione delle foto non riuscita. Riprova tra poco.");
  }
};

const NO_POSTS: GuestbookPost[] = [];

/** Posts for one bench, or the latest across all benches when no id is given. */
export const useGuestbook = (benchId?: number, enabled = true) => {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const { data: posts = NO_POSTS, isLoading, isError, refetch } = useQuery({
    queryKey: ["guestbook-posts", benchId ?? "all"],
    enabled,
    queryFn: async (): Promise<GuestbookPost[]> => {
      let query = supabase
        .from("community_posts")
        .select(
          `id, bench_id, content, rating, created_at,
          profiles:user_id (display_name, avatar_url),
          benches:bench_id (name),
          community_post_images (id, image_url)`,
        )
        .order("created_at", { ascending: false })
        .limit(FEED_LIMIT);
      if (benchId !== undefined) query = query.eq("bench_id", benchId);

      const { data, error } = await query;
      if (error) throw error;
      return data.map((post) => ({
        ...post,
        benches: post.benches && { name: toPlaceCase(post.benches.name) },
      }));
    },
  });

  const createPost = useMutation({
    mutationFn: async (post: NewPost) => {
      if (!user) throw new GuestbookError("Accedi per lasciare un messaggio.");
      await createGuestbookPost(user.id, post);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["guestbook-posts"] });
      toast.success("Messaggio aggiunto al Guestbook");
    },
    onError: (error) => {
      toast.error(
        error instanceof GuestbookError ? error.message : "Pubblicazione non riuscita. Riprova tra poco.",
      );
    },
  });

  return { posts, isLoading, isError, refetch, createPost };
};
