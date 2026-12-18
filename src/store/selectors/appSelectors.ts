import { RootState } from '@store/store';

export const selectIsOffline = (state: RootState) => state.app.isOffline;
export const selectToast = (state: RootState) => state.app.toast;
