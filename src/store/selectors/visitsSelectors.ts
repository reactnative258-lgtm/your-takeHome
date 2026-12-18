import { createSelector } from '@reduxjs/toolkit';
import {
  filterTodayVisits,
  getVisitSummary,
  sortVisitsNewestFirst,
} from '@features/visits/visitsHelpers';
import { RootState } from '@store/store';

export const selectAllVisits = (state: RootState) => state.visits.items;

export const selectTodayVisits = createSelector([selectAllVisits], visits =>
  sortVisitsNewestFirst(filterTodayVisits(visits)),
);

export const selectTodayVisitSummary = createSelector(
  [selectTodayVisits],
  todayVisits => getVisitSummary(todayVisits),
);

export const selectPendingVisits = createSelector([selectAllVisits], visits =>
  visits.filter(
    visit => visit.syncStatus === 'pending' || visit.syncStatus === 'failed',
  ),
);
