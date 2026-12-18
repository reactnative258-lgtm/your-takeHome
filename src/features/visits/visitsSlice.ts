import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Visit } from './visitsTypes';

export interface VisitsState {
  items: Visit[];
}

const initialState: VisitsState = {
  items: [],
};

const visitsSlice = createSlice({
  name: 'visits',
  initialState,
  reducers: {
    addVisit(state, action: PayloadAction<Visit>) {
      state.items.unshift(action.payload);
    },
    markVisitSyncing(state, action: PayloadAction<string>) {
      const visit = state.items.find(item => item.id === action.payload);
      if (visit) {
        visit.syncStatus = 'syncing';
        visit.lastError = undefined;
      }
    },
    markVisitSynced(
      state,
      action: PayloadAction<{ id: string; syncedAt: string }>,
    ) {
      const visit = state.items.find(item => item.id === action.payload.id);
      if (visit) {
        visit.syncStatus = 'synced';
        visit.syncedAt = action.payload.syncedAt;
        visit.lastError = undefined;
      }
    },
    markVisitFailed(
      state,
      action: PayloadAction<{ id: string; error: string }>,
    ) {
      const visit = state.items.find(item => item.id === action.payload.id);
      if (visit) {
        visit.syncStatus = 'failed';
        visit.lastError = action.payload.error;
        visit.retryCount += 1;
      }
    },
    resetStuckSyncingVisits(state) {
      // Recover visits that were mid-flight if the app closed before sync completed.
      state.items.forEach(visit => {
        if (visit.syncStatus === 'syncing') {
          visit.syncStatus = 'pending';
        }
      });
    },
  },
});

export const {
  addVisit,
  markVisitSyncing,
  markVisitSynced,
  markVisitFailed,
  resetStuckSyncingVisits,
} = visitsSlice.actions;

export default visitsSlice.reducer;
