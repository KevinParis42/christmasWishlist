'use client';

import Link from 'next/link';

import { useLocalizedPath } from '@/frontend/i18n/hooks/useLocalizedPath';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import type { Group } from '@/shared/groups/types';

export function Card({ group }: { group: Group }) {
  const localizePath = useLocalizedPath();
  const translate = useTranslate();

  return (
    <li>
      <Link
        className="flex flex-col gap-1 rounded-3xl bg-surface p-5 shadow-sm ring-berry hover:ring-2"
        href={localizePath(`/groups/${group.id}`)}
      >
        <span className="font-serif text-lg font-bold">{group.name}</span>
        <span className="text-sm text-pine-muted">
          {group.memberCount > 1
            ? translate('{memberCount} members', {
                memberCount: group.memberCount,
              })
            : translate('{memberCount} member', {
                memberCount: group.memberCount,
              })}
        </span>
      </Link>
    </li>
  );
}
