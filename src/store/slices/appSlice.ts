import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ToastMessage, ToastType } from '@app-types/common';

export interface AppState {
  isOffline: boolean;
  toast: ToastMessage | null;
}

const initialState: AppState = {
  isOffline: false,
  toast: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setOffline(state, action: PayloadAction<boolean>) {
      state.isOffline = action.payload;
    },
    toggleOffline(state) {
      state.isOffline = !state.isOffline;
    },
    showToast(
      state,
      action: PayloadAction<{ message: string; type?: ToastType }>,
    ) {
      state.toast = {
        id: `${Date.now()}`,
        message: action.payload.message,
        type: action.payload.type ?? 'info',
      };
    },
    hideToast(state) {
      state.toast = null;
    },
  },
});

export const { setOffline, toggleOffline, showToast, hideToast } =
  appSlice.actions;

export default appSlice.reducer;
