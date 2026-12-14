"use client";

/** Small local cache: repeated Generate actions do not repeat expensive serialization/codegen. */
const KEY = "esp32-iot-studio:code-cache:v1";
const MAX_ITEMS = 12;
type Entry = { key: string; code: string; at: number };

function read(): Entry[] {
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Entry[]; } catch { return []; }
}

export function cachedCode(key: string): string | null {
  try { return read().find((entry) => entry.key === key)?.code ?? null; } catch { return null; }
}

export function cacheCode(key: string, code: string) {
  try {
    const entries = read().filter((entry) => entry.key !== key);
    entries.unshift({ key, code, at: Date.now() });
    localStorage.setItem(KEY, JSON.stringify(entries.slice(0, MAX_ITEMS)));
  } catch { /* cache is an optimization only */ }
}
