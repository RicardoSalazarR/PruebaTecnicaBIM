import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { useTheme, type Theme } from '@/theme';

export function HomeScreen() {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>PruebaTecnicaBIM</Text>
        <Text style={styles.subtitle}>
          Proyecto base listo. Sustituye esta pantalla por la solución del caso
          práctico.
        </Text>
      </View>
    </Screen>
  );
}

const createStyles = ({ colors, spacing, typography }: Theme) =>
  StyleSheet.create({
    header: {
      gap: spacing.sm,
    },
    title: {
      ...typography.h1,
      color: colors.text,
    },
    subtitle: {
      ...typography.body,
      color: colors.textMuted,
    },
  });
