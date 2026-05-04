const fallback = 'http://localhost:8000';

const viteEnv =
  typeof import.meta !== 'undefined' && 'env' in import.meta
    ? (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {}
    : {};

export const API_BASE_URL = (
  viteEnv.VITE_API_BASE_URL || fallback
).replace(/\/$/, '');