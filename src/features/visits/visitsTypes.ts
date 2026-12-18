export type VisitOutcome = 'order_placed' | 'follow_up' | 'closed' | 'no_order';

export type SyncStatus = 'pending' | 'syncing' | 'synced' | 'failed';

export interface Visit {
  id: string;
  shopName: string;
  outcome: VisitOutcome;
  note: string;
  createdAt: string;
  syncStatus: SyncStatus;
  syncedAt?: string;
  lastError?: string;
  retryCount: number;
}

export interface VisitFormInput {
  shopName: string;
  outcome: VisitOutcome;
  note: string;
}

export interface SyncVisitRequest {
  id: string;
  shopName: string;
  outcome: VisitOutcome;
  note: string;
  createdAt: string;
}

export interface SyncVisitResponse {
  id: string;
  syncedAt: string;
}
