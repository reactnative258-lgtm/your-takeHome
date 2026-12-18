import { t } from '@i18n/index';
import { ApiError } from '@app-types/common';

interface FetchBaseQueryLikeError {
  status?: number | string;
  error?: string;
  data?: unknown;
}

function extractMessageFromData(data: unknown): string | undefined {
  if (typeof data === 'string' && data.trim().length > 0) {
    return data;
  }
  if (data !== null && typeof data === 'object') {
    const record = data as Record<string, unknown>;
    if (
      typeof record.message === 'string' &&
      record.message.trim().length > 0
    ) {
      return record.message;
    }
    if (typeof record.error === 'string' && record.error.trim().length > 0) {
      return record.error;
    }
  }
  return undefined;
}

export function normalizeApiError(error: unknown): ApiError {
  if (error === null || error === undefined) {
    return { status: 'UNKNOWN_ERROR', message: t('errors.unknown') };
  }

  if (typeof error === 'object') {
    const err = error as FetchBaseQueryLikeError;

    if (err.status === 'OFFLINE_ERROR') {
      return {
        status: 'OFFLINE_ERROR',
        message:
          extractMessageFromData(err.data) ?? t('network.offlineSyncBlocked'),
      };
    }

    if (err.status === 'FETCH_ERROR' || err.status === 'NETWORK_ERROR') {
      return {
        status: 'NETWORK_ERROR',
        message: t('errors.network'),
      };
    }

    if (err.status === 'TIMEOUT_ERROR') {
      return {
        status: 'TIMEOUT_ERROR',
        message: t('errors.timeout'),
      };
    }

    if (typeof err.status === 'number') {
      if (err.status === 401) {
        return {
          status: 401,
          message: extractMessageFromData(err.data) ?? t('errors.unauthorized'),
        };
      }
      if (err.status === 403) {
        return {
          status: 403,
          message: extractMessageFromData(err.data) ?? t('errors.forbidden'),
        };
      }
      return {
        status: err.status,
        message:
          extractMessageFromData(err.data) ?? err.error ?? t('errors.unknown'),
      };
    }

    if (typeof err.error === 'string' && err.error.trim().length > 0) {
      return {
        status: 'UNKNOWN_ERROR',
        message: err.error,
      };
    }
  }

  if (error instanceof Error) {
    return {
      status: 'UNKNOWN_ERROR',
      message: error.message || t('errors.unknown'),
    };
  }

  return {
    status: 'UNKNOWN_ERROR',
    message: t('errors.unknown'),
  };
}

export function getErrorMessage(error: unknown): string {
  return normalizeApiError(error).message;
}
