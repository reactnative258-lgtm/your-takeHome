import React from 'react';
import { LinkingOptions, NavigationContainer } from '@react-navigation/native';
import { AppStackParamList } from '@app-types/navigation';
import { AppNavigator } from './AppNavigator';
import { navigationRef } from './NavigationHelper';
import { AppRoutes } from './routes';

const linking: LinkingOptions<AppStackParamList> = {
  prefixes: ['fieldvisits://'],
  config: {
    screens: {
      [AppRoutes.TodayVisits]: 'today',
      [AppRoutes.LogVisit]: 'log-visit',
    },
  },
};

export function NavigationRoot() {
  return (
    <NavigationContainer ref={navigationRef} linking={linking}>
      <AppNavigator />
    </NavigationContainer>
  );
}
