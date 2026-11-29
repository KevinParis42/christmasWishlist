'use client';

import { createContext, type ReactNode, useContext } from 'react';

import type { User } from '@/shared/users/types';

type Users = { currentUser: User | null; users: User[] };

const UsersContext = createContext<Users>({ currentUser: null, users: [] });

export function UsersProvider({
  children,
  currentUser,
  users,
}: Users & { children: ReactNode }) {
  return <UsersContext value={{ currentUser, users }}>{children}</UsersContext>;
}

export function useCurrentUser() {
  return useContext(UsersContext).currentUser;
}

export function useUserDisplayName(userId: number | null) {
  return (
    useContext(UsersContext).users.find((user) => user.id === userId)
      ?.displayName ?? null
  );
}

export function useUserDisplayNames(userIds: number[]) {
  const { users } = useContext(UsersContext);

  return userIds
    .map((userId) => users.find((user) => user.id === userId)?.displayName)
    .filter((displayName) => displayName !== undefined);
}
