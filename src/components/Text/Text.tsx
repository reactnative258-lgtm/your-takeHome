import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { useTheme } from '@config/theme/theme';
import { ThemeColors } from '@config/theme/colors';
import { TypographyVariant } from '@config/theme/typography';

export interface AppTextProps extends RNTextProps {
  variant?: TypographyVariant;
  color?: keyof ThemeColors;
}

export function AppText({
  variant = 'body',
  color = 'textPrimary',
  style,
  children,
  ...rest
}: AppTextProps) {
  const theme = useTheme();

  return (
    <RNText
      style={[theme.typography[variant], { color: theme.colors[color] }, style]}
      {...rest}
    >
      {children}
    </RNText>
  );
}
