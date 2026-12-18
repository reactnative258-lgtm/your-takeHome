import { t } from '@i18n/index';
import { exceedsMaxLength, isNonEmptyString } from '@utils/validation';
import { Visit, VisitFormInput, VisitOutcome } from './visitsTypes';

export const VISIT_OUTCOMES: readonly VisitOutcome[] = [
  'order_placed',
  'follow_up',
  'closed',
  'no_order',
];

export const MAX_SHOP_NAME_LENGTH = 100;
export const MAX_NOTE_LENGTH = 500;

export interface VisitValidationResult {
  valid: boolean;
  errors: {
    shopName?: string;
    note?: string;
  };
}

export function validateVisitForm(
  input: VisitFormInput,
): VisitValidationResult {
  const errors: VisitValidationResult['errors'] = {};

  if (!isNonEmptyString(input.shopName)) {
    errors.shopName = t('validation.shopNameRequired');
  } else if (exceedsMaxLength(input.shopName, MAX_SHOP_NAME_LENGTH)) {
    errors.shopName = t('validation.shopNameTooLong');
  }

  if (exceedsMaxLength(input.note, MAX_NOTE_LENGTH)) {
    errors.note = t('validation.noteTooLong');
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createLocalVisit(
  input: VisitFormInput,
  now: Date = new Date(),
): Visit {
  const timestamp = now.getTime();
  const randomSuffix = Math.random().toString(36).slice(2, 8);

  return {
    id: `visit_${timestamp}_${randomSuffix}`,
    shopName: input.shopName.trim(),
    outcome: input.outcome,
    note: input.note.trim(),
    createdAt: now.toISOString(),
    syncStatus: 'pending',
    retryCount: 0,
  };
}

export function isSameDay(
  isoDate: string,
  referenceDate: Date = new Date(),
): boolean {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return false;
  }

  return (
    parsed.getFullYear() === referenceDate.getFullYear() &&
    parsed.getMonth() === referenceDate.getMonth() &&
    parsed.getDate() === referenceDate.getDate()
  );
}

export function filterTodayVisits(
  visits: Visit[],
  referenceDate: Date = new Date(),
): Visit[] {
  return visits.filter(visit => isSameDay(visit.createdAt, referenceDate));
}

export function sortVisitsNewestFirst(visits: Visit[]): Visit[] {
  return [...visits].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function getVisitSummary(visits: Visit[]): {
  total: number;
  synced: number;
  pendingOrFailed: number;
} {
  let synced = 0;
  let pendingOrFailed = 0;

  for (const visit of visits) {
    if (visit.syncStatus === 'synced') {
      synced += 1;
    } else {
      pendingOrFailed += 1;
    }
  }

  return {
    total: visits.length,
    synced,
    pendingOrFailed,
  };
}

export function formatVisitTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;

  return `${displayHour}:${minutes} ${period}`;
}
