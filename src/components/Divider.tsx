import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme, type Theme } from '@/theme';

export function Divider() {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return <View accessibilityElementsHidden style={styles.divider} />;
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    divider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: colors.border,
    },
  });
