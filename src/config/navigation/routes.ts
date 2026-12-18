export const AppRoutes = {
  TodayVisits: 'TodayVisits',
  LogVisit: 'LogVisit',
} as const;

export type AppRouteName = (typeof AppRoutes)[keyof typeof AppRoutes];
