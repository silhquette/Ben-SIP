/**
 * Single gateway to window.localStorage.
 * Treat this file as an external library: do not edit it casually.
 */

const STORAGE_EVENT = "storage";

const listeners = new Set<() => void>();

/** Notifies every listener registered in the current tab. */
function notify() {
  listeners.forEach((fn) => fn());
}

/**
 * Subscribes a listener to storage changes.
 * Covers changes from this tab and from other tabs.
 * The browser only fires the "storage" event in other tabs, so this tab
 * notifies its own listeners through notify().
 * Calling addEventListener repeatedly is safe because the handler is a
 * stable function reference.
 */
export function subscribe(listener: () => void) {
  if (typeof window === "undefined") return () => {};

  window.addEventListener(STORAGE_EVENT, notify);
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

/**
 * Reads a raw string value.
 * Returns null on the server and when storage access is blocked.
 */
export function readRaw(key: string): string | null {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Reads and parses a JSON value.
 * Returns the fallback when the key is missing or the stored data is corrupt.
 */
export function readJSON<T>(key: string, fallback: T): T {
  const raw = readRaw(key);
  if (raw === null) return fallback;

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/**
 * Serialises and writes a JSON value.
 * Returns false when the write fails, for example when the quota is full
 * or when storage access is blocked.
 */
export function writeJSON<T>(key: string, value: T): boolean {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    notify();
    return true;
  } catch {
    return false;
  }
}

/** Removes a single key. */
export function removeKey(key: string) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(key);
    notify();
  } catch {
    return;
  }
}