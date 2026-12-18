import React, { useCallback } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { Loader, Toast } from '@components/index';
import { NavigationRoot } from '@config/navigation/NavigationRoot';
import { ThemeProvider } from '@config/theme/theme';
import { resetStuckSyncingVisits } from '@features/visits/visitsSlice';
import { useAppDispatch, useAppSelector } from '@hooks/useAppRedux';
import { selectToast } from '@store/selectors/appSelectors';
import { hideToast } from '@store/slices/appSlice';
import { persistor, store } from '@store/store';

function GlobalToast() {
  const dispatch = useAppDispatch();
  const toast = useAppSelector(selectToast);

  const handleDismiss = useCallback(() => {
    dispatch(hideToast());
  }, [dispatch]);

  return <Toast toast={toast} onDismiss={handleDismiss} />;
}

export function AppRoot() {
  const handleBeforeLift = useCallback(() => {
    store.dispatch(resetStuckSyncingVisits());
  }, []);

  return (
    <Provider store={store}>
      <PersistGate
        loading={<Loader fullScreen />}
        persistor={persistor}
        onBeforeLift={handleBeforeLift}
      >
        <SafeAreaProvider>
          <ThemeProvider>
            <StatusBar barStyle="dark-content" />
            <NavigationRoot />
            <GlobalToast />
          </ThemeProvider>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}
