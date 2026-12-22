import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useVisitedBenches } from "./useVisitedBenches";

const { auth, db } = vi.hoisted(() => ({
  auth: { user: null as { id: string } | null, loading: false },
  db: { cloud: [] as number[], upsertError: null as object | null, upserted: [] as unknown[] },
}));

vi.mock("@/contexts/AuthContext", () => ({ useAuth: () => auth }));
vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      select: () => ({
        eq: async () => ({ data: db.cloud.map((bench_id) => ({ bench_id })), error: null }),
      }),
      upsert: async (rows: unknown) => {
        db.upserted.push(rows);
        return { error: db.upsertError };
      },
    }),
  },
}));

const KEY = "bigbench-visited";
const stored = () => JSON.parse(localStorage.getItem(KEY) ?? "null");

const setup = () => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(() => ({ a: useVisitedBenches(), b: useVisitedBenches() }), { wrapper });
};

beforeEach(() => {
  localStorage.clear();
  Object.assign(auth, { user: null, loading: false });
  Object.assign(db, { cloud: [], upsertError: null, upserted: [] });
});

describe("useVisitedBenches", () => {
  it("keeps every guest visit when several benches are toggled at once", async () => {
    localStorage.setItem(KEY, "[7]");
    const { result } = setup();
    await waitFor(() => expect(result.current.a.visitedIds).toEqual([7]));
    act(() => {
      result.current.a.toggleVisited(1);
      result.current.a.toggleVisited(2);
    });
    await waitFor(() => expect(stored()).toEqual([7, 1, 2]));
  });

  it("shares state between components", async () => {
    const { result } = setup();
    await waitFor(() => expect(result.current.a.loading).toBe(false));
    act(() => result.current.a.toggleVisited(5));
    await waitFor(() => expect(result.current.b.visitedSet.has(5)).toBe(true));
  });

  it("survives corrupted local storage", async () => {
    localStorage.setItem(KEY, "{oops");
    const { result } = setup();
    await waitFor(() => expect(result.current.a.loading).toBe(false));
    expect(result.current.a.visitedIds).toEqual([]);
  });

  it("merges guest visits into the account, then clears them", async () => {
    localStorage.setItem(KEY, "[1,2]");
    db.cloud = [2, 3];
    auth.user = { id: "u1" };
    const { result } = setup();
    await waitFor(() => expect(result.current.a.visitedIds).toEqual([2, 3, 1]));
    expect(db.upserted).toEqual([[{ user_id: "u1", bench_id: 1 }]]);
    expect(stored()).toBeNull();
  });

  it("keeps the guest copy when the merge fails", async () => {
    localStorage.setItem(KEY, "[1]");
    db.upsertError = { message: "offline" };
    auth.user = { id: "u1" };
    const { result } = setup();
    await waitFor(() => expect(result.current.a.visitedIds).toEqual([1]));
    expect(stored()).toEqual([1]);
  });

  it("rolls back a visit the server refuses", async () => {
    auth.user = { id: "u1" };
    db.upsertError = { message: "denied" };
    const { result } = setup();
    await waitFor(() => expect(result.current.a.loading).toBe(false));
    act(() => result.current.a.toggleVisited(9));
    await waitFor(() => expect(db.upserted).toHaveLength(1));
    await waitFor(() => expect(result.current.a.visitedIds).toEqual([]));
  });
});
