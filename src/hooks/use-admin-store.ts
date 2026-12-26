"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import type { PgStoreData } from "@/types/pg";
import { usePgData } from "@/components/providers/pg-data-provider";

export function useAdminStore() {
  const { refresh } = usePgData();
  const [authChecked, setAuthChecked] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [store, setStore] = useState<PgStoreData | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadStore = useCallback(async () => {
    const res = await fetch("/api/admin/data", { cache: "no-store" });
    if (res.status === 401) {
      setAuthed(false);
      setStore(null);
      return;
    }
    if (!res.ok) {
      toast.error("Could not load site settings.");
      return;
    }
    const json = (await res.json()) as PgStoreData;
    setStore(json);
    setDirty(false);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" });
        const json = await res.json();
        if (!active) return;
        setAuthed(Boolean(json.authenticated));
        if (json.authenticated) {
          await loadStore();
        }
      } finally {
        if (active) setAuthChecked(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [loadStore]);

  const login = useCallback(
    async (pin: string): Promise<{ ok: boolean; error?: string }> => {
      try {
        const res = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pin }),
        });
        const json = await res.json();
        if (!res.ok) {
          return { ok: false, error: json.error || "Incorrect PIN." };
        }
        setAuthed(true);
        await loadStore();
        toast.success("Signed in to Owner Panel");
        return { ok: true };
      } catch {
        return { ok: false, error: "Could not reach server. Please retry." };
      }
    },
    [loadStore],
  );

  const logout = useCallback(async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setStore(null);
    setDirty(false);
    toast.success("Signed out");
  }, []);

  const updateStore = useCallback(
    (updater: (prev: PgStoreData) => PgStoreData) => {
      setStore((prev) => (prev ? updater(prev) : prev));
      setDirty(true);
    },
    [],
  );

  const save = useCallback(async () => {
    if (!store) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(store),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Failed to save changes.");
        return;
      }
      setStore(json as PgStoreData);
      setDirty(false);
      await refresh();
      toast.success(
        `Changes saved and live across ${store.siteConfig.brandName}!`,
      );
    } catch {
      toast.error("Network error while saving.");
    } finally {
      setSaving(false);
    }
  }, [store, refresh]);

  const reset = useCallback(async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/data", { method: "DELETE" });
      if (!res.ok) {
        toast.error("Failed to reset defaults.");
        return false;
      }
      const json = (await res.json()) as PgStoreData;
      setStore(json);
      setDirty(false);
      await refresh();
      toast.success("Restored default content.");
      return true;
    } finally {
      setSaving(false);
    }
  }, [refresh]);

  return {
    authChecked,
    authed,
    store,
    dirty,
    saving,
    login,
    logout,
    updateStore,
    save,
    reset,
  };
}
