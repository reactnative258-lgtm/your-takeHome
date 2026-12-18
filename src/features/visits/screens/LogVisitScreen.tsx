import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppText, Button, Input, ScreenContainer } from '@components/index';
import { AppRoutes } from '@config/navigation/routes';
import { useTheme } from '@config/theme/theme';
import { useAppDispatch, useAppSelector } from '@hooks/useAppRedux';
import { t } from '@i18n/index';
import { selectIsOffline } from '@store/selectors/appSelectors';
import { showToast } from '@store/slices/appSlice';
import { AppStackParamList } from '@app-types/navigation';
import { useVisitSync } from '../useVisitSync';
import {
  createLocalVisit,
  validateVisitForm,
  VISIT_OUTCOMES,
} from '../visitsHelpers';
import { addVisit } from '../visitsSlice';
import { VisitOutcome } from '../visitsTypes';

type Props = NativeStackScreenProps<
  AppStackParamList,
  typeof AppRoutes.LogVisit
>;

export function LogVisitScreen({ navigation }: Props) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const isOffline = useAppSelector(selectIsOffline);
  const { syncSingleVisit } = useVisitSync();

  const [shopName, setShopName] = useState('');
  const [outcome, setOutcome] = useState<VisitOutcome>('order_placed');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<{ shopName?: string; note?: string }>(
    {},
  );
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    const validation = validateVisitForm({ shopName, outcome, note });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSaving(true);

    const visit = createLocalVisit({ shopName, outcome, note });
    // Persist locally first so nothing can be lost even if signal drops or app closes.
    dispatch(addVisit(visit));
    setIsSaving(false);
    navigation.goBack();

    if (isOffline) {
      dispatch(
        showToast({
          message: t('logVisit.savedOffline'),
          type: 'warning',
        }),
      );
      return;
    }

    syncSingleVisit(visit).then(ok => {
      dispatch(
        showToast({
          message: ok
            ? t('logVisit.savedOnline')
            : t('logVisit.savedSyncFailed'),
          type: ok ? 'success' : 'error',
        }),
      );
    });
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: theme.spacing.lg,
            gap: theme.spacing.lg,
          }}
        >
          {isOffline ? (
            <View
              style={{
                backgroundColor: theme.colors.warningSoft,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.md,
              }}
            >
              <AppText variant="bodySmall" color="warning">
                {t('network.offlineBanner')}
              </AppText>
            </View>
          ) : null}

          <Input
            testID="shop-name-input"
            label={t('logVisit.shopNameLabel')}
            placeholder={t('logVisit.shopNamePlaceholder')}
            value={shopName}
            onChangeText={text => {
              setShopName(text);
              if (errors.shopName) {
                setErrors(prev => ({ ...prev, shopName: undefined }));
              }
            }}
            error={errors.shopName}
            autoCapitalize="words"
            returnKeyType="next"
          />

          <View>
            <AppText
              variant="label"
              color="textPrimary"
              style={{ marginBottom: theme.spacing.sm }}
            >
              {t('logVisit.outcomeLabel')}
            </AppText>
            <View style={styles.outcomeGrid}>
              {VISIT_OUTCOMES.map(option => {
                const selected = option === outcome;
                return (
                  <Pressable
                    key={option}
                    testID={`outcome-${option}`}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    onPress={() => setOutcome(option)}
                    style={[
                      styles.outcomeChip,
                      {
                        backgroundColor: selected
                          ? theme.colors.primarySoft
                          : theme.colors.surface,
                        borderColor: selected
                          ? theme.colors.primary
                          : theme.colors.border,
                        borderRadius: theme.borderRadius.md,
                        paddingHorizontal: theme.spacing.md,
                        paddingVertical: theme.spacing.md,
                      },
                    ]}
                  >
                    <AppText
                      variant="bodySmall"
                      color={selected ? 'primary' : 'textPrimary'}
                    >
                      {t(`outcomes.${option}`)}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Input
            testID="note-input"
            label={t('logVisit.noteLabel')}
            placeholder={t('logVisit.notePlaceholder')}
            value={note}
            onChangeText={text => {
              setNote(text);
              if (errors.note) {
                setErrors(prev => ({ ...prev, note: undefined }));
              }
            }}
            error={errors.note}
            multiline
          />

          <Button
            testID="save-visit-button"
            title={
              isSaving ? t('logVisit.submittingCta') : t('logVisit.submitCta')
            }
            loading={isSaving}
            onPress={handleSave}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  outcomeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  outcomeChip: {
    borderWidth: 1,
    minWidth: '47%',
    flexGrow: 1,
    alignItems: 'center',
  },
});
