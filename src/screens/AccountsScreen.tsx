import { useCallback, useMemo } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  type ListRenderItem,
} from 'react-native';

import { AccountCard } from '@/components/AccountCard';
import { Screen } from '@/components/Screen';
import { StateView } from '@/components/StateView';
import { useAccounts } from '@/hooks/useAccounts';
import type { Account } from '@/models/Account';
import type { RootStackScreenProps } from '@/navigation/types';
import { useTheme, type Theme } from '@/theme';

const COPY = {
  loading: 'Cargando cuentas…',
  errorTitle: 'No pudimos cargar tus cuentas',
  retry: 'Reintentar',
  emptyTitle: 'Aún no tienes cuentas',
  emptyDescription: 'Cuando abras una cuenta la verás aquí.',
} as const;

const EDGES = ['bottom'] as const;

const keyExtractor = (account: Account) => String(account.id);

export function AccountsScreen({
  navigation,
}: RootStackScreenProps<'Accounts'>) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const refreshColors = useMemo(
    () => [theme.colors.primary],
    [theme.colors.primary],
  );

  const {
    accounts,
    isLoading,
    isRefreshing,
    isEmpty,
    errorMessage,
    refresh,
    retry,
  } = useAccounts();

  const openDetail = useCallback(
    (account: Account) => {
      navigation.navigate('AccountDetail', { account });
    },
    [navigation],
  );

  const renderItem = useCallback<ListRenderItem<Account>>(
    ({ item }) => <AccountCard account={item} onPress={openDetail} />,
    [openDetail],
  );

  if (isLoading) {
    return (
      <Screen edges={EDGES}>
        <StateView loading title={COPY.loading} />
      </Screen>
    );
  }

  if (errorMessage) {
    return (
      <Screen edges={EDGES}>
        <StateView
          tone="danger"
          title={COPY.errorTitle}
          description={errorMessage}
          action={{ label: COPY.retry, onPress: retry }}
        />
      </Screen>
    );
  }

  return (
    <Screen edges={EDGES} padded={false}>
      <FlatList
        data={accounts}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={[
          styles.listContent,
          isEmpty && styles.emptyContent,
        ]}
        ListEmptyComponent={
          <StateView
            title={COPY.emptyTitle}
            description={COPY.emptyDescription}
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={theme.colors.primary}
            colors={refreshColors}
          />
        }
      />
    </Screen>
  );
}

const createStyles = ({ spacing }: Theme) =>
  StyleSheet.create({
    listContent: {
      padding: spacing.lg,
      gap: spacing.md,
    },
    emptyContent: {
      flexGrow: 1,
    },
  });
