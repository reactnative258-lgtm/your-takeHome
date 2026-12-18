import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTheme } from '@config/theme/theme';
import { AppText } from '@components/Text';

export interface LoaderProps {
  message?: string;
  fullScreen?: boolean;
}

export function Loader({ message, fullScreen = false }: LoaderProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        fullScreen ? styles.fullScreen : undefined,
        { backgroundColor: fullScreen ? theme.colors.background : undefined },
      ]}
    >
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {message ? (
        <AppText
          variant="bodySmall"
          color="textSecondary"
          style={{ marginTop: theme.spacing.sm }}
        >
          {message}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  fullScreen: {
    flex: 1,
  },
});
