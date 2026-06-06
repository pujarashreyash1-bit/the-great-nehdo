import { createActor } from "@/backend";
import type { DailyMenuItem } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const QUERY_KEY = ["dailyMenu"] as const;

// ── Query: fetch daily menu items ──────────────────────────────────────────

export function useDailyMenu() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<DailyMenuItem[]>({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      if (!actor) return [];
      // getDailyMenu returns DailyMenuItem[]
      const result = await (
        actor as unknown as {
          getDailyMenu: () => Promise<DailyMenuItem[]>;
        }
      ).getDailyMenu();
      return result;
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5, // 5 min
    placeholderData: [],
  });
}

// ── Mutation: verify admin password ───────────────────────────────────────

export function useVerifyPassword() {
  const { actor, isFetching } = useActor(createActor);

  return useMutation<boolean, Error, string>({
    mutationFn: async (password: string) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      const result = await (
        actor as unknown as {
          verifyPassword: (p: string) => Promise<boolean>;
        }
      ).verifyPassword(password);
      return result;
    },
  });
}

// ── Mutation: add menu item ────────────────────────────────────────────────

export function useAddMenuItem() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation<
    { ok: string } | { err: string },
    Error,
    { name: string; description: string; password: string }
  >({
    mutationFn: async ({ name, description, password }) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      const desc: [] | [string] = description.trim()
        ? [description.trim()]
        : [];
      return (
        actor as unknown as {
          addMenuItem: (
            p: string,
            n: string,
            d: [] | [string],
          ) => Promise<{ ok: string } | { err: string }>;
        }
      ).addMenuItem(password, name, desc);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEY }),
  });
}

// ── Mutation: update menu item ─────────────────────────────────────────────

export function useUpdateMenuItem() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation<
    { ok: string } | { err: string },
    Error,
    { id: bigint; name: string; description: string; password: string }
  >({
    mutationFn: async ({ id, name, description, password }) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      const desc: [] | [string] = description.trim()
        ? [description.trim()]
        : [];
      return (
        actor as unknown as {
          updateMenuItem: (
            p: string,
            id: bigint,
            n: string,
            d: [] | [string],
          ) => Promise<{ ok: string } | { err: string }>;
        }
      ).updateMenuItem(password, id, name, desc);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEY }),
  });
}

// ── Mutation: delete menu item ─────────────────────────────────────────────

export function useDeleteMenuItem() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation<
    { ok: string } | { err: string },
    Error,
    { id: bigint; password: string }
  >({
    mutationFn: async ({ id, password }) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          deleteMenuItem: (
            p: string,
            id: bigint,
          ) => Promise<{ ok: string } | { err: string }>;
        }
      ).deleteMenuItem(password, id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEY }),
  });
}
