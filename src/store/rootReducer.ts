import { combineReducers, configureStore } from '@reduxjs/toolkit';
import visitsReducer from '@features/visits/visitsSlice';
import { api } from './api/api';
import appReducer from './slices/appSlice';

export const rootReducer = combineReducers({
  app: appReducer,
  visits: visitsReducer,
  [api.reducerPath]: api.reducer,
});

export function createTestStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        serializableCheck: false,
      }).concat(api.middleware),
  });
}

export type RootState = ReturnType<typeof rootReducer>;
