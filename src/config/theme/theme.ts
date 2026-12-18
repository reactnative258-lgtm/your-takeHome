import React, { createContext, useContext } from 'react';
import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';

export const borderRadius = {
  sm: 6,
  md: 10,
  lg: 14,
  full: 999,
} as const;

export const shadows = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
} as const;

export const appTheme = {
  colors,
  spacing,
  typography,
  borderRadius,
  shadows,
} as const;

export type AppTheme = typeof appTheme;

const ThemeContext = createContext<AppTheme>(appTheme);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return React.createElement(
    ThemeContext.Provider,
    { value: appTheme },
    children,
  );
}

export function useTheme(): AppTheme {
  return useContext(ThemeContext);
}
