import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { Account } from '@/models/Account';

export type RootStackParamList = {
  Accounts: undefined;
  AccountDetail: { account: Account };
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
