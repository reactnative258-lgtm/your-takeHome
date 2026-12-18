import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppText, Button, ScreenContainer } from '@components/index';
import { AppRoutes } from '@config/navigation/routes';
import { useTheme } from '@config/theme/theme';
import { useAppDispatch, useAppSelector } from '@hooks/useAppRedux';
import { t } from '@i18n/index';
import { selectIsOffline } from '@store/selectors/appSelectors';
import {
  selectPendingVisits,
  selectTodayVisits,
  selectTodayVisitSummary,
} from '@store/selectors/visitsSelectors';
import { setOffline, showToast } from '@store/slices/appSlice';
import { AppStackParamList } from '@app-types/navigation';
import { VisitCard } from '../components/VisitCard';
import { useVisitSync } from '../useVisitSync';
import { Visit } from '../visitsTypes';

type Props = NativeStackScreenProps<
  AppStackParamList,
  typeof AppRoutes.TodayVisits
>;

export function TodayVisitsScreen({ navigation }: Props) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const isOffline = useAppSelector(selectIsOffline);
  const todayVisits = useAppSelector(selectTodayVisits);
  const pendingVisits = useAppSelector(selectPendingVisits);
  const summary = useAppSelector(selectTodayVisitSummary);
  const { syncSingleVisit, syncPendingVisits } = useVisitSync();
  const [isBatchSyncing, setIsBatchSyncing] = useState(false);

  const handleSyncAll = useCallback(
    async (visitsToSync: Visit[]) => {
      if (visitsToSync.length === 0 || isBatchSyncing) {
        return;
      }
      setIsBatchSyncing(true);
      const result = await syncPendingVisits(visitsToSync);
      setIsBatchSyncing(false);

      if (result.failed > 0) {
        dispatch(
          showToast({
            message: t('network.offlineSyncBlocked'),
            type: 'warning',
          }),
        );
      } else if (result.succeeded > 0) {
        dispatch(
          showToast({
            message: t('logVisit.savedOnline'),
            type: 'success',
          }),
        );
      }
    },
    [dispatch, isBatchSyncing, syncPendingVisits],
  );

  const handleToggleSignal = useCallback(async () => {
    const nextOffline = !isOffline;
    dispatch(setOffline(nextOffline));

    if (!nextOffline && pendingVisits.length > 0) {
      await handleSyncAll(pendingVisits);
    }
  }, [dispatch, handleSyncAll, isOffline, pendingVisits]);

  const handleRetryVisit = useCallback(
    async (visit: Visit) => {
      const ok = await syncSingleVisit(visit);
      if (ok) {
        dispatch(
          showToast({
            message: t('logVisit.savedOnline'),
            type: 'success',
          }),
        );
      } else {
        dispatch(
          showToast({
            message: t('logVisit.savedSyncFailed'),
            type: 'error',
          }),
        );
      }
    },
    [dispatch, syncSingleVisit],
  );

  const renderVisitItem = useCallback(
    ({ item }: { item: Visit }) => (
      <VisitCard visit={item} onRetry={handleRetryVisit} />
    ),
    [handleRetryVisit],
  );

  return (
    <ScreenContainer style={{ paddingHorizontal: theme.spacing.lg }}>
      <View style={[styles.topSection, { paddingTop: theme.spacing.md }]}>
        <Pressable
          testID="signal-toggle"
          accessibilityRole="switch"
          accessibilityState={{ checked: !isOffline }}
          onPress={handleToggleSignal}
          style={[
            styles.signalBanner,
            {
              backgroundColor: isOffline
                ? theme.colors.warningSoft
                : theme.colors.successSoft,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.md,
              marginBottom: theme.spacing.md,
            },
          ]}
        >
          <View style={styles.signalHeader}>
            <AppText variant="label" color={isOffline ? 'warning' : 'success'}>
              {isOffline ? t('network.offline') : t('network.online')}
            </AppText>
            <AppText variant="caption" color="textSecondary">
              {t('network.toggleOnlineHint')}
            </AppText>
          </View>
          {isOffline ? (
            <AppText
              variant="bodySmall"
              color="warning"
              style={{ marginTop: theme.spacing.xs }}
            >
              {t('network.offlineBanner')}
            </AppText>
          ) : null}
        </Pressable>

        <View style={[styles.summaryRow, { marginBottom: theme.spacing.md }]}>
          <View
            style={[
              styles.summaryCard,
              {
                backgroundColor: theme.colors.surface,
                borderRadius: theme.borderRadius.md,
                borderColor: theme.colors.borderSubtle,
                padding: theme.spacing.md,
              },
            ]}
          >
            <AppText variant="h2" color="textPrimary">
              {summary.total}
            </AppText>
            <AppText variant="caption" color="textSecondary">
              {t('todayVisits.summaryTotal')}
            </AppText>
          </View>

          <View
            style={[
              styles.summaryCard,
              {
                backgroundColor: theme.colors.surface,
                borderRadius: theme.borderRadius.md,
                borderColor: theme.colors.borderSubtle,
                padding: theme.spacing.md,
              },
            ]}
          >
            <AppText variant="h2" color="success">
              {summary.synced}
            </AppText>
            <AppText variant="caption" color="textSecondary">
              {t('todayVisits.summarySynced')}
            </AppText>
          </View>

          <View
            style={[
              styles.summaryCard,
              {
                backgroundColor: theme.colors.surface,
                borderRadius: theme.borderRadius.md,
                borderColor: theme.colors.borderSubtle,
                padding: theme.spacing.md,
              },
            ]}
          >
            <AppText
              variant="h2"
              color={summary.pendingOrFailed > 0 ? 'warning' : 'textMuted'}
            >
              {summary.pendingOrFailed}
            </AppText>
            <AppText variant="caption" color="textSecondary">
              {t('todayVisits.summaryPending')}
            </AppText>
          </View>
        </View>

        <View style={[styles.actionsRow, { marginBottom: theme.spacing.lg }]}>
          <Button
            testID="log-visit-button"
            title={t('todayVisits.logVisitCta')}
            onPress={() => navigation.navigate(AppRoutes.LogVisit)}
            style={styles.primaryAction}
          />
          {pendingVisits.length > 0 ? (
            <Button
              testID="sync-pending-button"
              title={
                isBatchSyncing
                  ? t('todayVisits.syncingCta')
                  : `${t('todayVisits.syncAllCta')} (${pendingVisits.length})`
              }
              variant="secondary"
              loading={isBatchSyncing}
              onPress={() => handleSyncAll(pendingVisits)}
            />
          ) : null}
        </View>
      </View>

      <FlatList
        data={todayVisits}
        keyExtractor={item => item.id}
        renderItem={renderVisitItem}
        contentContainerStyle={
          todayVisits.length === 0
            ? styles.emptyListContainer
            : styles.listContent
        }
        ListEmptyComponent={
          <View
            style={[
              styles.emptyState,
              {
                backgroundColor: theme.colors.surface,
                borderRadius: theme.borderRadius.lg,
                borderColor: theme.colors.borderSubtle,
                padding: theme.spacing.xl,
              },
            ]}
          >
            <AppText variant="h3" color="textPrimary" style={styles.centered}>
              {t('todayVisits.emptyTitle')}
            </AppText>
            <AppText
              variant="bodySmall"
              color="textSecondary"
              style={[styles.centered, { marginTop: theme.spacing.sm }]}
            >
              {t('todayVisits.emptySubtitle')}
            </AppText>
          </View>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topSection: {
    width: '100%',
  },
  signalBanner: {
    width: '100%',
  },
  signalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
  },
  summaryCard: {
    flex: 1,
    borderWidth: 1,
    alignItems: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryAction: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyListContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 32,
  },
  emptyState: {
    borderWidth: 1,
    alignItems: 'center',
  },
  centered: {
    textAlign: 'center',
  },
});
