import { useEffect, useState } from "react";

/**
 * A useState-like hook that persists its value to localStorage under the
 * given key, and hydrates from it on first render. Safe to use with
 * objects/arrays since values are JSON-serialized.
 *
 * @template T
 * @param {string} key
 * @param {T} initialValue
 * @returns {[T, (value: T | ((prev: T) => T)) => void]}
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage may be full or unavailable (e.g. private browsing) — fail silently
      // since chat history persistence is a non-critical enhancement.
    }
  }, [key, value]);

  return [value, setValue];
}
