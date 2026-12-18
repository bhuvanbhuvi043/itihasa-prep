import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AppLanguage } from './translations';

type TargetLang = 'ta' | 'hi';

const STORAGE_PREFIX = 'itihasa-prep-tr-v1-';
const MAX_LOCAL_CACHE_ENTRIES = 3500;
const MAX_CHUNK_ITEMS = 32;
const MAX_CHUNK_CHARS = 6500;
const MAX_PARALLEL_CHUNKS = 5;

const memoryCache: Record<TargetLang, Map<string, string>> = {
  ta: new Map(),
  hi: new Map(),
};

const loadedFromStorage: Record<TargetLang, boolean> = {
  ta: false,
  hi: false,
};

const inFlightPromises = new Map<string, Promise<string>>();

function ensureLoadedFromStorage(lang: TargetLang): void {
  if (loadedFromStorage[lang]) return;
  loadedFromStorage[lang] = true;
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${lang}`);
    if (!raw) return;
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
        if (typeof v === 'string' && v.trim().length > 0) {
          memoryCache[lang].set(k, v);
        }
      }
    }
  } catch {
    // Ignore storage read errors
  }
}

let persistTimer: Record<TargetLang, ReturnType<typeof setTimeout> | null> = {
  ta: null,
  hi: null,
};

function schedulePersistCache(lang: TargetLang): void {
  if (typeof window === 'undefined') return;
  if (persistTimer[lang]) clearTimeout(persistTimer[lang]!);
  persistTimer[lang] = setTimeout(() => {
    persistTimer[lang] = null;
    try {
      const cache = memoryCache[lang];
      // Trim oldest entries if over cap
      while (cache.size > MAX_LOCAL_CACHE_ENTRIES) {
        const oldest = cache.keys().next().value;
        if (oldest === undefined) break;
        cache.delete(oldest);
      }
      const obj: Record<string, string> = {};
      for (const [k, v] of cache.entries()) {
        obj[k] = v;
      }
      window.localStorage.setItem(`${STORAGE_PREFIX}${lang}`, JSON.stringify(obj));
    } catch {
      // Ignore quota exceeded errors cleanly
    }
  }, 400);
}

/**
 * Pure helper: splits unique non-empty strings into size- and count-bounded chunks
 * so every /api/translate batch stays fast and well under payload limits.
 */
export function chunkTextsForTranslation(
  texts: string[],
  maxItems = MAX_CHUNK_ITEMS,
  maxChars = MAX_CHUNK_CHARS,
): string[][] {
  const unique: string[] = [];
  const seen = new Set<string>();
  for (const raw of texts) {
    const trimmed = raw.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    unique.push(trimmed);
  }

  const chunks: string[][] = [];
  let current: string[] = [];
  let currentChars = 0;

  for (const text of unique) {
    const len = text.length;
    if (
      current.length > 0 &&
      (current.length >= maxItems || currentChars + len > maxChars)
    ) {
      chunks.push(current);
      current = [];
      currentChars = 0;
    }
    current.push(text);
    currentChars += len;
  }

  if (current.length > 0) {
    chunks.push(current);
  }
  return chunks;
}

export function getCachedTranslation(lang: AppLanguage, text: string): string | undefined {
  if (lang === 'en') return text;
  const trimmed = text.trim();
  if (!trimmed) return text;
  ensureLoadedFromStorage(lang);
  return memoryCache[lang].get(trimmed);
}

export function clearMemoryTranslationCacheForTests(): void {
  memoryCache.ta.clear();
  memoryCache.hi.clear();
  loadedFromStorage.ta = false;
  loadedFromStorage.hi = false;
  inFlightPromises.clear();
}

async function fetchTranslatedChunk(
  lang: TargetLang,
  chunk: string[],
): Promise<string[]> {
  const response = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ targetLang: lang, texts: chunk }),
  });

  if (!response.ok) {
    let errDetail = `HTTP ${response.status}`;
    try {
      const errJson = (await response.json()) as { error?: string };
      if (errJson?.error) errDetail = errJson.error;
    } catch {
      // Ignore parse error
    }
    throw new Error(errDetail);
  }

  const data = (await response.json()) as { translations?: unknown };
  if (!Array.isArray(data.translations) || data.translations.length !== chunk.length) {
    throw new Error('Unexpected translation response shape from server.');
  }

  return data.translations.map((val, idx) =>
    typeof val === 'string' && val.trim().length > 0 ? val.trim() : chunk[idx],
  );
}

/**
 * Translates an array of English texts into Tamil or Hindi in bounded parallel chunks,
 * invoking `onProgress` after each chunk resolves so UI updates progressively.
 */
export async function translateTextsBatch(
  lang: TargetLang,
  texts: string[],
  onProgress?: () => void,
): Promise<void> {
  ensureLoadedFromStorage(lang);

  const missing: string[] = [];
  const pendingPromises: Promise<string>[] = [];

  for (const raw of texts) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (memoryCache[lang].has(trimmed)) continue;
    const inflightKey = `${lang}::${trimmed}`;
    const existing = inFlightPromises.get(inflightKey);
    if (existing) {
      pendingPromises.push(existing);
    } else {
      missing.push(trimmed);
    }
  }

  const chunks = chunkTextsForTranslation(missing);

  // Register resolvers so concurrent callers share the exact same requests
  const chunkTasks = chunks.map((chunk) => {
    const resolvers: Array<{ resolve: (v: string) => void; reject: (e: unknown) => void }> = [];
    for (const item of chunk) {
      const inflightKey = `${lang}::${item}`;
      const p = new Promise<string>((resolve, reject) => {
        resolvers.push({ resolve, reject });
      });
      // Prevent unhandled rejection warnings if nobody awaits an individual entry directly
      p.catch(() => {});
      inFlightPromises.set(inflightKey, p);
    }

    return async () => {
      try {
        const translated = await fetchTranslatedChunk(lang, chunk);
        chunk.forEach((src, idx) => {
          const out = translated[idx] ?? src;
          memoryCache[lang].set(src, out);
          inFlightPromises.delete(`${lang}::${src}`);
          resolvers[idx]?.resolve(out);
        });
        schedulePersistCache(lang);
        onProgress?.();
      } catch (err) {
        chunk.forEach((src, idx) => {
          inFlightPromises.delete(`${lang}::${src}`);
          resolvers[idx]?.reject(err);
        });
        throw err;
      }
    };
  });

  // Run chunks with bounded concurrency
  let cursor = 0;
  let firstError: unknown = null;

  const worker = async () => {
    while (cursor < chunkTasks.length) {
      const myIdx = cursor++;
      try {
        await chunkTasks[myIdx]();
      } catch (err) {
        if (!firstError) firstError = err;
      }
    }
  };

  const workerCount = Math.min(MAX_PARALLEL_CHUNKS, chunkTasks.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  if (pendingPromises.length > 0) {
    await Promise.allSettled(pendingPromises);
    onProgress?.();
  }

  if (firstError) {
    throw firstError;
  }
}

export interface UseTranslatedTextsResult {
  /** Translates a given English source string using the active language cache (falls back to source while loading). */
  tr: (text: string) => string;
  /** True while one or more missing strings for the active view are being translated. */
  isTranslating: boolean;
  /** Error message if translation failed, null otherwise. */
  translationError: string | null;
  /** Retries translating any still-missing strings. */
  retryTranslation: () => void;
}

export function useTranslatedTexts(
  texts: string[],
  language: AppLanguage,
): UseTranslatedTextsResult {
  const [version, setVersion] = useState(0);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  // Build a stable signature for the unique set of texts requested
  const uniqueTexts = useMemo(() => {
    const out: string[] = [];
    const seen = new Set<string>();
    for (const raw of texts) {
      if (!raw) continue;
      const trimmed = raw.trim();
      if (!trimmed || seen.has(trimmed)) continue;
      seen.add(trimmed);
      out.push(trimmed);
    }
    return out;
  }, [texts]);

  const signature = useMemo(() => uniqueTexts.join('\u0001'), [uniqueTexts]);
  const uniqueRef = useRef<string[]>(uniqueTexts);
  uniqueRef.current = uniqueTexts;

  useEffect(() => {
    if (language === 'en') {
      setIsTranslating(false);
      setTranslationError(null);
      return;
    }

    ensureLoadedFromStorage(language);
    const items = uniqueRef.current;
    const hasMissing = items.some((s) => !memoryCache[language].has(s));

    if (!hasMissing) {
      setIsTranslating(false);
      setTranslationError(null);
      setVersion((v) => v + 1);
      return;
    }

    let cancelled = false;
    setIsTranslating(true);
    setTranslationError(null);

    translateTextsBatch(language, items, () => {
      if (!cancelled) {
        setVersion((v) => v + 1);
      }
    })
      .then(() => {
        if (!cancelled) {
          setIsTranslating(false);
          setVersion((v) => v + 1);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setIsTranslating(false);
          setTranslationError(
            err instanceof Error ? err.message : 'Unable to translate content right now.',
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [language, signature, retryToken]);

  const tr = useCallback(
    (text: string): string => {
      if (language === 'en' || !text) return text;
      const trimmed = text.trim();
      if (!trimmed) return text;
      ensureLoadedFromStorage(language);
      // Read version to ensure consumers re-render when cache updates
      void version;
      return memoryCache[language].get(trimmed) ?? text;
    },
    [language, version],
  );

  const retryTranslation = useCallback(() => {
    setRetryToken((n) => n + 1);
  }, []);

  return { tr, isTranslating, translationError, retryTranslation };
}
