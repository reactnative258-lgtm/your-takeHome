import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from '@config/theme/theme';
import { AppText } from '@components/Text';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  testID?: string;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  testID,
}: ButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;

  const variantBackground = {
    primary: theme.colors.primary,
    secondary: theme.colors.primarySoft,
    outline: theme.colors.surface,
    danger: theme.colors.danger,
  }[variant];

  const variantTextColor = {
    primary: 'textInverse',
    secondary: 'primary',
    outline: 'textPrimary',
    danger: 'textInverse',
  }[variant] as 'textInverse' | 'primary' | 'textPrimary';

  const variantBorder =
    variant === 'outline'
      ? { borderWidth: 1, borderColor: theme.colors.border }
      : undefined;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: variantBackground,
          borderRadius: theme.borderRadius.md,
          paddingVertical: theme.spacing.md,
          paddingHorizontal: theme.spacing.lg,
          opacity: isDisabled ? 0.55 : pressed ? 0.85 : 1,
        },
        variantBorder,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={
            variant === 'primary' || variant === 'danger'
              ? theme.colors.textInverse
              : theme.colors.primary
          }
        />
      ) : (
        <AppText variant="button" color={variantTextColor}>
          {title}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
