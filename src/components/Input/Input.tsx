import React from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '@config/theme/theme';
import { AppText } from '@components/Text';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
}

export function Input({
  label,
  error,
  containerStyle,
  multiline = false,
  style,
  ...rest
}: InputProps) {
  const theme = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <AppText
          variant="label"
          color="textPrimary"
          style={{ marginBottom: theme.spacing.xs }}
        >
          {label}
        </AppText>
      ) : null}
      <TextInput
        multiline={multiline}
        placeholderTextColor={theme.colors.textMuted}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[
          styles.input,
          theme.typography.body,
          {
            backgroundColor: theme.colors.surface,
            color: theme.colors.textPrimary,
            borderColor: error ? theme.colors.danger : theme.colors.border,
            borderRadius: theme.borderRadius.md,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.md,
          },
          multiline ? styles.multiline : undefined,
          style,
        ]}
        {...rest}
      />
      {error ? (
        <AppText
          variant="caption"
          color="danger"
          style={{ marginTop: theme.spacing.xs }}
        >
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    borderWidth: 1,
    minHeight: 46,
  },
  multiline: {
    minHeight: 100,
  },
});
