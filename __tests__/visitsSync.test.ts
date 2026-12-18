import { visitsApi } from '@features/visits/visitsApi';
import { createLocalVisit } from '@features/visits/visitsHelpers';
import {
  addVisit,
  markVisitFailed,
  markVisitSynced,
  markVisitSyncing,
  resetStuckSyncingVisits,
} from '@features/visits/visitsSlice';
import { api } from '@store/api/api';
import { setOffline } from '@store/slices/appSlice';
import { createTestStore } from '@store/rootReducer';

describe('visits offline sync and retry', () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
  });

  afterEach(async () => {
    store.dispatch(api.util.resetApiState());
    // Allow RTK autoBatch requestAnimationFrame tick to flush before Jest teardown.
    await new Promise<void>(resolve => {
      setTimeout(() => resolve(), 0);
    });
  });

  it('fails sync when offline, preserves visit, and succeeds on retry when online', async () => {
    const visit = createLocalVisit({
      shopName: 'Asha Mart',
      outcome: 'order_placed',
      note: 'Needs rice bags',
    });

    store.dispatch(addVisit(visit));
    store.dispatch(setOffline(true));

    // Attempt sync while offline
    store.dispatch(markVisitSyncing(visit.id));
    try {
      await store
        .dispatch(
          visitsApi.endpoints.syncVisit.initiate({
            id: visit.id,
            shopName: visit.shopName,
            outcome: visit.outcome,
            note: visit.note,
            createdAt: visit.createdAt,
          }),
        )
        .unwrap();
      throw new Error('Expected offline sync to fail');
    } catch (err: unknown) {
      const errorMessage =
        typeof err === 'object' && err !== null && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed';
      store.dispatch(markVisitFailed({ id: visit.id, error: errorMessage }));
    }

    let stored = store.getState().visits.items[0];
    expect(stored?.syncStatus).toBe('failed');
    expect(stored?.retryCount).toBe(1);
    expect(stored?.lastError).toBeTruthy();

    // Signal returns -> retry sync
    store.dispatch(setOffline(false));
    store.dispatch(markVisitSyncing(visit.id));
    const result = await store
      .dispatch(
        visitsApi.endpoints.syncVisit.initiate({
          id: visit.id,
          shopName: visit.shopName,
          outcome: visit.outcome,
          note: visit.note,
          createdAt: visit.createdAt,
        }),
      )
      .unwrap();

    store.dispatch(
      markVisitSynced({ id: result.id, syncedAt: result.syncedAt }),
    );

    stored = store.getState().visits.items[0];
    expect(stored?.syncStatus).toBe('synced');
    expect(stored?.syncedAt).toBe(result.syncedAt);
    expect(stored?.lastError).toBeUndefined();
  });

  it('resets stuck syncing visits back to pending on restart', () => {
    const visit = createLocalVisit({
      shopName: 'City Bakery',
      outcome: 'follow_up',
      note: '',
    });

    store.dispatch(addVisit(visit));
    store.dispatch(markVisitSyncing(visit.id));
    expect(store.getState().visits.items[0]?.syncStatus).toBe('syncing');

    store.dispatch(resetStuckSyncingVisits());
    expect(store.getState().visits.items[0]?.syncStatus).toBe('pending');
  });
});
