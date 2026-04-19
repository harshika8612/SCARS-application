interface CacheItem {
  value: any;
  expiry: number;
}

// In-memory global store to share cache across serverless invocations locally
const globalCache = (global as any).memoryCache || new Map<string, CacheItem>();
if (process.env.NODE_ENV !== 'production') {
  (global as any).memoryCache = globalCache;
}

export const getCache = <T>(key: string): T | null => {
  const item = globalCache.get(key);
  if (!item) return null;
  
  if (Date.now() > item.expiry) {
    globalCache.delete(key);
    return null;
  }
  
  return item.value as T;
};

export const setCache = (key: string, value: any, ttlSeconds: number = 60): void => {
  globalCache.set(key, { 
    value, 
    expiry: Date.now() + (ttlSeconds * 1000) 
  });
};

export const clearCache = (prefix?: string): void => {
  if (!prefix) {
    globalCache.clear();
    return;
  }
  
  for (const key of globalCache.keys()) {
    if (key.startsWith(prefix)) {
      globalCache.delete(key);
    }
  }
};
