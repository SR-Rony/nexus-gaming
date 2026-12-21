const globalForCache = globalThis as unknown as {
  __nexusCache?: Map<string, { value: unknown; expiresAt: number }>;
};

const store =
  globalForCache.__nexusCache ?? (globalForCache.__nexusCache = new Map());

/**
 * In-memory stale-while-revalidate cache for server queries.
 * Survives Next.js dev HMR via globalThis so remote DB latency only hits once.
 */
export async function cachedQuery<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs = 60_000
): Promise<T> {
  const now = Date.now();
  const hit = store.get(key);

  if (hit) {
    if (hit.expiresAt > now) {
      return hit.value as T;
    }
    // Stale-while-revalidate: return stale immediately and refresh in background
    fetcher()
      .then((val) => {
        store.set(key, { value: val, expiresAt: Date.now() + ttlMs });
      })
      .catch(() => {});
    return hit.value as T;
  }

  const value = await fetcher();
  store.set(key, { value, expiresAt: now + ttlMs });
  return value;
}
