'use client';

import { createContext, type ReactNode, useContext } from 'react';

import type { Group } from '@/shared/groups/types';

type Groups = {
  createGroup: (formData: FormData) => Promise<void>;
  groups: Group[];
};

const DEFAULT_GROUPS: Groups = {
  createGroup: async () => {},
  groups: [],
};

const GroupsContext = createContext<Groups>(DEFAULT_GROUPS);

export function Provider({
  children,
  ...groups
}: Partial<Groups> & { children: ReactNode }) {
  return (
    <GroupsContext value={{ ...DEFAULT_GROUPS, ...groups }}>
      {children}
    </GroupsContext>
  );
}

export function useGroups() {
  return useContext(GroupsContext);
}

export function useGroup(groupId: number) {
  return (
    useContext(GroupsContext).groups.find((group) => group.id === groupId) ??
    null
  );
}
