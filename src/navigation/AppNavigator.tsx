import { useMemo } from 'react';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  type Theme as NavigationTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AccountDetail } from '@/screens/AccountDetail';
import { AccountsScreen } from '@/screens/AccountsScreen';
import { useTheme } from '@/theme';

import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const SCREEN_TITLES = {
  accounts: 'Mis cuentas',
  detail: 'Detalle de cuenta',
} as const;

export function AppNavigator() {
  const theme = useTheme();
  const navigationTheme = useMemo(
    () => createNavigationTheme(theme.isDark, theme.colors),
    [theme.isDark, theme.colors],
  );

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator>
        <Stack.Screen
          name="Accounts"
          component={AccountsScreen}
          options={{ title: SCREEN_TITLES.accounts }}
        />
        <Stack.Screen
          name="AccountDetail"
          component={AccountDetail}
          options={{ title: SCREEN_TITLES.detail }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function createNavigationTheme(
  isDark: boolean,
  colors: ReturnType<typeof useTheme>['colors'],
): NavigationTheme {
  const base = isDark ? DarkTheme : DefaultTheme;

  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.background,
      text: colors.text,
      border: colors.border,
    },
  };
}
