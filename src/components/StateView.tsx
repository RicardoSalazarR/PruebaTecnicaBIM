import { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useTheme, type Theme } from '@/theme';

import { Button } from './Button';

type StateViewProps = {
  title: string;
  description?: string;
  loading?: boolean;
  tone?: 'neutral' | 'danger';
  action?: {
    label: string;
    onPress: () => void;
  };
};

export function StateView({
  title,
  description,
  loading = false,
  tone = 'neutral',
  action,
}: StateViewProps) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color={theme.colors.primary} />
      ) : null}

      <Text style={[styles.title, tone === 'danger' && styles.danger]}>
        {title}
      </Text>

      {description ? (
        <Text style={styles.description}>{description}</Text>
      ) : null}

      {action ? (
        <View style={styles.action}>
          <Button label={action.label} onPress={action.onPress} />
        </View>
      ) : null}
    </View>
  );
}

const createStyles = ({ colors, spacing, typography }: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      padding: spacing.lg,
    },
    title: {
      ...typography.h2,
      color: colors.text,
      textAlign: 'center',
    },
    danger: {
      color: colors.danger,
    },
    description: {
      ...typography.body,
      color: colors.textMuted,
      textAlign: 'center',
    },
    action: {
      marginTop: spacing.md,
    },
  });
