import { API_ENDPOINTS } from '@config/api/endpoints';
import { api } from '@store/api/api';
import { SyncVisitRequest, SyncVisitResponse } from './visitsTypes';

export const visitsApi = api.injectEndpoints({
  endpoints: builder => ({
    syncVisit: builder.mutation<SyncVisitResponse, SyncVisitRequest>({
      query: payload => ({
        url: API_ENDPOINTS.VISITS,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Visit'],
    }),
  }),
});

export const { useSyncVisitMutation } = visitsApi;
