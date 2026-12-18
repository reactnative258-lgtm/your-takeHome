import { useCallback } from 'react';
import { useAppDispatch } from '@hooks/useAppRedux';
import { getErrorMessage } from '@utils/errorHandler';
import { logger } from '@utils/logger';
import { useSyncVisitMutation } from './visitsApi';
import {
  markVisitFailed,
  markVisitSynced,
  markVisitSyncing,
} from './visitsSlice';
import { Visit } from './visitsTypes';

export function useVisitSync() {
  const dispatch = useAppDispatch();
  const [syncVisitMutation, { isLoading }] = useSyncVisitMutation();

  const syncSingleVisit = useCallback(
    async (visit: Visit): Promise<boolean> => {
      dispatch(markVisitSyncing(visit.id));

      try {
        const result = await syncVisitMutation({
          id: visit.id,
          shopName: visit.shopName,
          outcome: visit.outcome,
          note: visit.note,
          createdAt: visit.createdAt,
        }).unwrap();

        dispatch(
          markVisitSynced({
            id: result.id,
            syncedAt: result.syncedAt,
          }),
        );
        logger.info('Visit synced', { id: visit.id });
        return true;
      } catch (error) {
        const message = getErrorMessage(error);
        dispatch(markVisitFailed({ id: visit.id, error: message }));
        logger.warn('Visit sync failed', { id: visit.id, message });
        return false;
      }
    },
    [dispatch, syncVisitMutation],
  );

  const syncPendingVisits = useCallback(
    async (visits: Visit[]): Promise<{ succeeded: number; failed: number }> => {
      const targets = visits.filter(
        visit =>
          visit.syncStatus === 'pending' || visit.syncStatus === 'failed',
      );

      let succeeded = 0;
      let failed = 0;

      for (const visit of targets) {
        const ok = await syncSingleVisit(visit);
        if (ok) {
          succeeded += 1;
        } else {
          failed += 1;
        }
      }

      return { succeeded, failed };
    },
    [syncSingleVisit],
  );

  return {
    syncSingleVisit,
    syncPendingVisits,
    isSyncing: isLoading,
  };
}
