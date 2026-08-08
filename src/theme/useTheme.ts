import { useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { darkColors, lightColors, type AppColors } from './colors';
import { radius, spacing } from './spacing';
import { typography } from './typography';

export type Theme = {
  colors: AppColors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  isDark: boolean;
};

export function useTheme(): Theme {
  const isDark = useColorScheme() === 'dark';

  return useMemo(
    () => ({
      colors: isDark ? darkColors : lightColors,
      spacing,
      radius,
      typography,
      isDark,
    }),
    [isDark],
  );
}
