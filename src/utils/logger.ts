import { envConfig } from '@config/env/config';

const SENSITIVE_KEYS = ['token', 'authorization', 'password', 'secret'];

function redactValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(redactValue);
  }
  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>).map(
      ([key, val]) => {
        const lower = key.toLowerCase();
        if (SENSITIVE_KEYS.some(sensitive => lower.includes(sensitive))) {
          return [key, '[REDACTED]'];
        }
        return [key, redactValue(val)];
      },
    );
    return Object.fromEntries(entries);
  }
  return value;
}

function formatMeta(meta?: unknown): unknown[] {
  if (meta === undefined) {
    return [];
  }
  return [redactValue(meta)];
}

export const logger = {
  debug(message: string, meta?: unknown): void {
    if (!envConfig.IS_DEV) {
      return;
    }
    console.debug(`[DEBUG] ${message}`, ...formatMeta(meta));
  },

  info(message: string, meta?: unknown): void {
    if (!envConfig.IS_DEV) {
      return;
    }
    console.info(`[INFO] ${message}`, ...formatMeta(meta));
  },

  warn(message: string, meta?: unknown): void {
    if (!envConfig.IS_DEV) {
      return;
    }
    console.warn(`[WARN] ${message}`, ...formatMeta(meta));
  },

  error(message: string, meta?: unknown): void {
    if (!envConfig.IS_DEV) {
      return;
    }
    console.error(`[ERROR] ${message}`, ...formatMeta(meta));
  },
};
