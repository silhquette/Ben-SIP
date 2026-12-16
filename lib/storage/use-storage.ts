"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { readJSON, readRaw, subscribe, writeJSON } from "./store";

/**
 * Reads and writes a single localStorage key.
 * The returned API mirrors useState.
 *
 * Pass a module-level constant as `fallback` so the value stays referentially
 * stable. Read through this hook instead of calling localStorage directly.
 */
export function useLocalStorage<T>(key: string, fallback: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null,
  );

  const value = useMemo(() => {
    if (raw === null) return fallback;

    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }, [raw, fallback]);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const current = readJSON(key, fallback);
      writeJSON(key, typeof next === "function" ? (next as (prev: T) => T)(current) : next);
    },
    [key, fallback],
  );

  return [value, setValue] as const;
}