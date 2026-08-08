import { useMemo } from 'react';
import { StyleSheet, Text, type StyleProp, type TextStyle } from 'react-native';

import { useTheme, type Theme, type TypographyToken } from '@/theme';
import { formatCurrency } from '@/utils/currency';

type AmountProps = {
  value: number;
  variant?: Extract<TypographyToken, 'h1' | 'h2' | 'body'>;
  style?: StyleProp<TextStyle>;
};

export function Amount({ value, variant = 'h2', style }: AmountProps) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Text
      numberOfLines={1}
      style={[styles.base, styles[variant], style]}>
      {formatCurrency(value)}
    </Text>
  );
}

const createStyles = ({ colors, typography }: Theme) =>
  StyleSheet.create({
    base: {
      color: colors.text,
      fontVariant: ['tabular-nums'],
    },
    h1: typography.h1,
    h2: typography.h2,
    body: typography.body,
  });
