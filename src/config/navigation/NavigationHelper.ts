import { createNavigationContainerRef } from '@react-navigation/native';
import { AppStackParamList } from '@app-types/navigation';

export const navigationRef = createNavigationContainerRef<AppStackParamList>();

export function navigate<RouteName extends keyof AppStackParamList>(
  ...args: undefined extends AppStackParamList[RouteName]
    ?
        | [screen: RouteName]
        | [screen: RouteName, params: AppStackParamList[RouteName]]
    : [screen: RouteName, params: AppStackParamList[RouteName]]
): void {
  if (navigationRef.isReady()) {
    navigationRef.navigate(...(args as [never]));
  }
}

export function goBack(): void {
  if (navigationRef.isReady() && navigationRef.canGoBack()) {
    navigationRef.goBack();
  }
}
