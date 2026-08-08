import { API_BASE_URL, API_TIMEOUT_MS } from '@/config/env';
import { parseAccounts, type Account } from '@/models/Account';

import { createHttpClient } from './http';

const ENDPOINTS = {
  accounts: '/api/accounts',
} as const;

const http = createHttpClient(API_BASE_URL);

export async function fetchAccounts(): Promise<Account[]> {
  const payload = await http.get<unknown>(ENDPOINTS.accounts, {
    timeoutMs: API_TIMEOUT_MS,
  });

  return parseAccounts(payload);
}
