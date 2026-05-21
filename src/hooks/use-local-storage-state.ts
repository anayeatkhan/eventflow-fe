import { useCallback, useEffect, useState } from "react";

type SetStateAction<T> = T | ((prev: T) => T);

export function useLocalStorageState<T>(
  initialState: T,
  key: string,
): [T, (value: SetStateAction<T>) => void] {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialState;

    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialState;
    } catch {
      return initialState;
    }
  });

  // write to localStorage whenever value changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // no action needed
    }
  }, [value, key]);

  // sync across tabs
  useEffect(() => {
    const handler = (event: StorageEvent) => {
      if (event.key !== key) return;
      if (!event.newValue) return;

      try {
        setValue(JSON.parse(event.newValue) as T);
      } catch {
        // no action needed
      }
    };

    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [key]);

  // optional safer setter (supports functional updates)
  const setState = useCallback((next: SetStateAction<T>) => {
    setValue((prev) => {
      const resolved =
        typeof next === "function" ? (next as (p: T) => T)(prev) : next;

      return resolved;
    });
  }, []);

  return [value, setState];
}
