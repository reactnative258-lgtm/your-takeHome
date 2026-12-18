import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '@config/theme/theme';
import { LogVisitScreen } from '@features/visits/screens/LogVisitScreen';
import { TodayVisitsScreen } from '@features/visits/screens/TodayVisitsScreen';
import { t } from '@i18n/index';
import { AppStackParamList } from '@app-types/navigation';
import { AppRoutes } from './routes';

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppNavigator() {
  const theme = useTheme();

  return (
    <Stack.Navigator
      initialRouteName={AppRoutes.TodayVisits}
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.textPrimary,
        headerTitleStyle: {
          fontWeight: '600',
        },
        contentStyle: {
          backgroundColor: theme.colors.background,
        },
      }}
    >
      <Stack.Screen
        name={AppRoutes.TodayVisits}
        component={TodayVisitsScreen}
        options={{ title: t('todayVisits.title') }}
      />
      <Stack.Screen
        name={AppRoutes.LogVisit}
        component={LogVisitScreen}
        options={{ title: t('logVisit.title') }}
      />
    </Stack.Navigator>
  );
}
