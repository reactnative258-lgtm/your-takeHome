import { envConfig } from '@config/env/config';

export const API_TIMEOUT_MS = envConfig.API_TIMEOUT_MS;

export const STUB_SYNC_DELAY_MS = 350;

export const API_HEADERS = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
} as const;
