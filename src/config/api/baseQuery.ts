import {
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';
import { envConfig } from '@config/env/config';
import { t } from '@i18n/index';
import { ApiError } from '@app-types/common';
import { normalizeApiError } from '@utils/errorHandler';
import { logger } from '@utils/logger';
import {
  API_HEADERS,
  API_TIMEOUT_MS,
  STUB_SYNC_DELAY_MS,
} from './apiConstants';
import { API_ENDPOINTS } from './endpoints';

interface StateWithApp {
  app?: {
    isOffline?: boolean;
  };
}

const rawFetchBaseQuery = fetchBaseQuery({
  baseUrl: `${envConfig.API_URL}/${envConfig.API_VERSION}`,
  timeout: API_TIMEOUT_MS,
  prepareHeaders: headers => {
    Object.entries(API_HEADERS).forEach(([key, value]) => {
      headers.set(key, value);
    });
    return headers;
  },
});

function delay(ms: number): Promise<void> {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

async function handleStubRequest(
  args: string | FetchArgs,
): Promise<{ data: unknown } | { error: ApiError }> {
  const url = typeof args === 'string' ? args : args.url;
  const method = typeof args === 'string' ? 'GET' : args.method ?? 'GET';

  await delay(STUB_SYNC_DELAY_MS);

  if (url === API_ENDPOINTS.VISITS && method === 'POST') {
    const body =
      typeof args === 'object' && args.body && typeof args.body === 'object'
        ? (args.body as Record<string, unknown>)
        : {};

    return {
      data: {
        id: body.id ?? `srv_${Date.now()}`,
        syncedAt: new Date().toISOString(),
      },
    };
  }

  return {
    error: {
      status: 404,
      message: `Stub endpoint not found: ${method} ${url}`,
    },
  };
}

export const baseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  ApiError
> = async (args, api, extraOptions) => {
  const state = api.getState() as StateWithApp;
  const isOffline = state?.app?.isOffline ?? false;

  if (isOffline) {
    const offlineError: ApiError = {
      status: 'OFFLINE_ERROR',
      message: t('network.offlineSyncBlocked'),
    };
    logger.warn('Sync blocked while offline', {
      url: typeof args === 'string' ? args : args.url,
    });
    return { error: offlineError };
  }

  if (envConfig.API_MODE === 'stub') {
    return handleStubRequest(args);
  }

  const result = await rawFetchBaseQuery(args, api, extraOptions);

  if (result.error) {
    const normalized = normalizeApiError(result.error);
    if (normalized.status === 401 || normalized.status === 403) {
      logger.warn('Authorization error on API request', {
        status: normalized.status,
      });
    } else {
      logger.error('API request failed', {
        status: normalized.status,
        message: normalized.message,
      });
    }
    return { error: normalized };
  }

  return { data: result.data };
};
