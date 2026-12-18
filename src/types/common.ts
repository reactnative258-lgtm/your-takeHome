export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

export type ApiErrorStatus =
  | number
  | 'NETWORK_ERROR'
  | 'TIMEOUT_ERROR'
  | 'OFFLINE_ERROR'
  | 'UNKNOWN_ERROR';

export interface ApiError {
  status: ApiErrorStatus;
  message: string;
  code?: string;
}
