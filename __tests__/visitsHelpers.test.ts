import {
  createLocalVisit,
  filterTodayVisits,
  getVisitSummary,
  sortVisitsNewestFirst,
  validateVisitForm,
} from '@features/visits/visitsHelpers';
import { Visit } from '@features/visits/visitsTypes';

describe('visitsHelpers', () => {
  it('validates required shop name and note length', () => {
    const emptyResult = validateVisitForm({
      shopName: '   ',
      outcome: 'order_placed',
      note: '',
    });
    expect(emptyResult.valid).toBe(false);
    expect(emptyResult.errors.shopName).toBeDefined();

    const validResult = validateVisitForm({
      shopName: 'Sharma Kirana',
      outcome: 'follow_up',
      note: 'Restock cooking oil next week',
    });
    expect(validResult.valid).toBe(true);
    expect(validResult.errors).toEqual({});
  });

  it('creates a local pending visit with trimmed fields', () => {
    const now = new Date('2026-12-18T10:30:00.000Z');
    const visit = createLocalVisit(
      {
        shopName: '  Patel Store  ',
        outcome: 'order_placed',
        note: '  2 cartons  ',
      },
      now,
    );

    expect(visit.shopName).toBe('Patel Store');
    expect(visit.note).toBe('2 cartons');
    expect(visit.syncStatus).toBe('pending');
    expect(visit.retryCount).toBe(0);
    expect(visit.createdAt).toBe(now.toISOString());
  });

  it('filters today visits and sorts newest first', () => {
    const reference = new Date('2026-12-18T12:00:00.000Z');
    const visits: Visit[] = [
      {
        id: '1',
        shopName: 'Yesterday Shop',
        outcome: 'closed',
        note: '',
        createdAt: '2026-12-17T09:00:00.000Z',
        syncStatus: 'synced',
        retryCount: 0,
      },
      {
        id: '2',
        shopName: 'Morning Shop',
        outcome: 'order_placed',
        note: '',
        createdAt: '2026-12-18T08:00:00.000Z',
        syncStatus: 'pending',
        retryCount: 0,
      },
      {
        id: '3',
        shopName: 'Noon Shop',
        outcome: 'no_order',
        note: '',
        createdAt: '2026-12-18T11:30:00.000Z',
        syncStatus: 'failed',
        retryCount: 1,
      },
    ];

    const today = sortVisitsNewestFirst(filterTodayVisits(visits, reference));
    expect(today.map(v => v.id)).toEqual(['3', '2']);
    expect(getVisitSummary(today)).toEqual({
      total: 2,
      synced: 0,
      pendingOrFailed: 2,
    });
  });
});
