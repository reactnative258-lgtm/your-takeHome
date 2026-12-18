import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '@config/api/baseQuery';

export const api = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Visit'],
  endpoints: () => ({}),
});
