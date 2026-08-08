import { useCallback, useState } from 'react';

import type { Account } from '@/models/Account';
import { fetchAccounts } from '@/services/accountService';
import { toUserMessage } from '@/utils/errorMessage';

import { useAsync } from './useAsync';

export type UseAccountsResult = {
  accounts: Account[];
  isLoading: boolean;
  isRefreshing: boolean;
  isEmpty: boolean;
  errorMessage: string | null;
  refresh: () => Promise<void>;
  retry: () => Promise<void>;
};

const NO_ACCOUNTS: Account[] = [];

export function useAccounts(): UseAccountsResult {
  const { status, data, error, run } = useAsync(fetchAccounts);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await run();
    } finally {
      setIsRefreshing(false);
    }
  }, [run]);

  const accounts = data ?? NO_ACCOUNTS;

  return {
    accounts,
    isLoading: (status === 'loading' || status === 'idle') && !isRefreshing,
    isRefreshing,
    isEmpty: status === 'success' && accounts.length === 0,
    errorMessage: status === 'error' ? toUserMessage(error) : null,
    refresh,
    retry: run,
  };
}
