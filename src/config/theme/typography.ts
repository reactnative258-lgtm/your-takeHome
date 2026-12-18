import { TextStyle } from 'react-native';

export const typography = {
  h1: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '700',
  } satisfies TextStyle,
  h2: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '700',
  } satisfies TextStyle,
  h3: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
  } satisfies TextStyle,
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
  } satisfies TextStyle,
  bodySmall: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
  } satisfies TextStyle,
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
  } satisfies TextStyle,
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  } satisfies TextStyle,
  button: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
  } satisfies TextStyle,
} as const;

export type TypographyVariant = keyof typeof typography;
