import { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { Amount } from '@/components/Amount';
import { Card } from '@/components/Card';
import { Divider } from '@/components/Divider';
import { InfoRow } from '@/components/InfoRow';
import { Screen } from '@/components/Screen';
import type { RootStackScreenProps } from '@/navigation/types';
import { useTheme, type Theme } from '@/theme';

const LABELS = {
  number: 'Número',
  type: 'Tipo',
  balance: 'Saldo',
} as const;

const EDGES = ['bottom'] as const;

export function AccountDetail({
  route,
}: RootStackScreenProps<'AccountDetail'>) {
  const { account } = route.params;

  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Screen edges={EDGES} padded={false}>
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <InfoRow label={LABELS.number} value={account.number} />
          <Divider />
          <InfoRow label={LABELS.type} value={account.type} />
          <Divider />
          <InfoRow
            label={LABELS.balance}
            value={<Amount value={account.balance} variant="h1" />}
          />
        </Card>
      </ScrollView>
    </Screen>
  );
}

const createStyles = ({ spacing }: Theme) =>
  StyleSheet.create({
    content: {
      padding: spacing.lg,
    },
  });
