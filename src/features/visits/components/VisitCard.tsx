import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button } from '@components/index';
import { useTheme } from '@config/theme/theme';
import { t } from '@i18n/index';
import { formatVisitTime } from '../visitsHelpers';
import { SyncStatus, Visit } from '../visitsTypes';

interface VisitCardProps {
  visit: Visit;
  onRetry: (visit: Visit) => void;
}

export function VisitCard({ visit, onRetry }: VisitCardProps) {
  const theme = useTheme();

  const statusConfig: Record<
    SyncStatus,
    {
      label: string;
      bg: string;
      color: 'success' | 'warning' | 'info' | 'danger';
    }
  > = {
    synced: {
      label: t('syncStatus.synced'),
      bg: theme.colors.successSoft,
      color: 'success',
    },
    pending: {
      label: t('syncStatus.pending'),
      bg: theme.colors.warningSoft,
      color: 'warning',
    },
    syncing: {
      label: t('syncStatus.syncing'),
      bg: theme.colors.infoSoft,
      color: 'info',
    },
    failed: {
      label: t('syncStatus.failed'),
      bg: theme.colors.dangerSoft,
      color: 'danger',
    },
  };

  const badge = statusConfig[visit.syncStatus];
  const canRetry =
    visit.syncStatus === 'failed' || visit.syncStatus === 'pending';

  return (
    <View
      testID={`visit-card-${visit.id}`}
      style={[
        styles.card,
        theme.shadows.card,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.lg,
          borderColor: theme.colors.borderSubtle,
          padding: theme.spacing.lg,
          marginBottom: theme.spacing.md,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <AppText variant="h3" style={styles.shopName} numberOfLines={1}>
          {visit.shopName}
        </AppText>
        <View
          style={[
            styles.badge,
            {
              backgroundColor: badge.bg,
              borderRadius: theme.borderRadius.full,
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: theme.spacing.xs,
            },
          ]}
        >
          <AppText variant="caption" color={badge.color}>
            {badge.label}
          </AppText>
        </View>
      </View>

      <View style={[styles.metaRow, { marginTop: theme.spacing.xs }]}>
        <AppText variant="caption" color="primary">
          {t(`outcomes.${visit.outcome}`)}
        </AppText>
        <AppText variant="caption" color="textMuted">
          {formatVisitTime(visit.createdAt)}
        </AppText>
      </View>

      {visit.note.length > 0 ? (
        <AppText
          variant="bodySmall"
          color="textSecondary"
          style={{ marginTop: theme.spacing.sm }}
        >
          {visit.note}
        </AppText>
      ) : null}

      {visit.syncStatus === 'failed' && visit.lastError ? (
        <AppText
          variant="caption"
          color="danger"
          style={{ marginTop: theme.spacing.sm }}
        >
          {visit.lastError}
        </AppText>
      ) : null}

      {canRetry ? (
        <View style={{ marginTop: theme.spacing.md }}>
          <Button
            title={t('actions.retry')}
            variant="outline"
            onPress={() => onRetry(visit)}
            testID={`retry-visit-${visit.id}`}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  shopName: {
    flex: 1,
  },
  badge: {
    alignSelf: 'flex-start',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
