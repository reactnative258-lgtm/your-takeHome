import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import { api } from './api/api';
import { rootReducer, RootState } from './rootReducer';

const isJestEnv = typeof jest !== 'undefined';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  // Only persist offline visit records; server cache (api) and UI state (app) stay ephemeral.
  whitelist: ['visits'],
  timeout: isJestEnv ? 0 : 5000,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(api.middleware),
});

export const persistor = persistStore(store);

export type { RootState };
export type AppDispatch = typeof store.dispatch;
