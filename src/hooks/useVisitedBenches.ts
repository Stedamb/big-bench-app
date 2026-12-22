import { useCallback, useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

const LOCAL_KEY = "bigbench-visited";

export const readLocalVisits = (): number[] => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id) => Number.isInteger(id)) : [];
  } catch {
    return [];
  }
};

const writeLocalVisits = (ids: number[]) => localStorage.setItem(LOCAL_KEY, JSON.stringify(ids));

/** Loads the user's visits, first merging any collected as a guest on this device. */
const fetchVisits = async (userId: string): Promise<number[]> => {
  const { data, error } = await supabase
    .from("visited_benches")
    .select("bench_id")
    .eq("user_id", userId);
  if (error) throw error;

  const cloud = data.map((row) => row.bench_id);
  const local = readLocalVisits();
  const pending = local.filter((id) => !cloud.includes(id));

  if (pending.length > 0) {
    const { error: uploadError } = await supabase.from("visited_benches").upsert(
      pending.map((bench_id) => ({ user_id: userId, bench_id })),
      { onConflict: "user_id,bench_id" },
    );
    // Keep the local copy until the merge is confirmed, so nothing is lost.
    if (uploadError) return [...cloud, ...pending];
  }
  localStorage.removeItem(LOCAL_KEY);
  return [...cloud, ...pending];
};

const NO_VISITS: number[] = [];

/**
 * Visited benches, shared by every component through the query cache: marking a
 * bench in one place updates the map, the passport and the detail page at once.
 */
export const useVisitedBenches = () => {
  const { user, loading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  const userId = user?.id;
  const queryKey = useMemo(() => ["visited-benches", userId ?? "guest"], [userId]);

  const { data: visitedIds = NO_VISITS, isPending } = useQuery({
    queryKey,
    enabled: !authLoading,
    staleTime: 1000 * 60 * 5,
    queryFn: () => (userId ? fetchVisits(userId) : readLocalVisits()),
  });

  const { mutate } = useMutation({
    mutationFn: async ({ id, visited }: { id: number; visited: boolean }) => {
      if (!userId) {
        const others = readLocalVisits().filter((v) => v !== id);
        writeLocalVisits(visited ? [...others, id] : others);
        return;
      }
      const { error } = visited
        ? await supabase
            .from("visited_benches")
            .upsert({ user_id: userId, bench_id: id }, { onConflict: "user_id,bench_id" })
        : await supabase.from("visited_benches").delete().eq("user_id", userId).eq("bench_id", id);
      if (error) throw error;
    },
    onMutate: async ({ id, visited }) => {
      await queryClient.cancelQueries({ queryKey });
      queryClient.setQueryData<number[]>(queryKey, (current = []) => {
        const others = current.filter((v) => v !== id);
        return visited ? [...others, id] : others;
      });
    },
    onError: (_error, { id, visited }) => {
      // Undo only this bench: other toggles may have succeeded meanwhile.
      queryClient.setQueryData<number[]>(queryKey, (current = []) => {
        const others = current.filter((v) => v !== id);
        return visited ? others : [...others, id];
      });
      toast.error("Non è stato possibile salvare la visita. Controlla la connessione e riprova.");
    },
  });

  const toggleVisited = useCallback(
    (id: number) => {
      const current = queryClient.getQueryData<number[]>(queryKey) ?? [];
      mutate({ id, visited: !current.includes(id) });
    },
    [mutate, queryClient, queryKey],
  );

  const visitedSet = useMemo(() => new Set(visitedIds), [visitedIds]);

  return { visitedIds, visitedSet, toggleVisited, loading: isPending };
};
