import { useCallback, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { maskAccountNumber, type Account } from '@/models/Account';
import { useTheme, type Theme } from '@/theme';
import { formatCurrency } from '@/utils/currency';

import { Amount } from './Amount';
import { Card } from './Card';

type AccountCardProps = {
  account: Account;
  onPress: (account: Account) => void;
};

export function AccountCard({ account, onPress }: AccountCardProps) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const handlePress = useCallback(() => {
    onPress(account);
  }, [account, onPress]);

  return (
    <Card
      onPress={handlePress}
      accessibilityLabel={`${account.type}, terminación ${account.number.slice(
        -4,
      )}, saldo ${formatCurrency(account.balance)}`}>
      <View style={styles.header}>
        <Text style={styles.type} numberOfLines={1}>
          {account.type}
        </Text>
        <Text style={styles.number}>{maskAccountNumber(account.number)}</Text>
      </View>

      <View style={styles.balance}>
        <Text style={styles.balanceLabel}>Saldo disponible</Text>
        <Amount value={account.balance} />
      </View>
    </Card>
  );
}

const createStyles = ({ colors, spacing, typography }: Theme) =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.sm,
    },
    type: {
      ...typography.body,
      color: colors.text,
      fontWeight: '600',
      flexShrink: 1,
    },
    number: {
      ...typography.caption,
      color: colors.textMuted,
    },
    balance: {
      marginTop: spacing.md,
      gap: spacing.xs,
    },
    balanceLabel: {
      ...typography.caption,
      color: colors.textMuted,
    },
  });
