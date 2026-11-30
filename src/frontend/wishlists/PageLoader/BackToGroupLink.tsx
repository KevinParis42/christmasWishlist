'use client';

import { BackLink } from '@/frontend/BackLink';
import { useGroup } from '@/frontend/groups/Provider';
import { useLocalizedPath } from '@/frontend/i18n/hooks/useLocalizedPath';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';

export function BackToGroupLink({ groupId }: { groupId: number }) {
  const translate = useTranslate();
  const localizePath = useLocalizedPath();
  const group = useGroup(groupId);

  if (!group) {
    return null;
  }
  return (
    <BackLink href={localizePath(`/groups/${group.id}`)}>
      {translate('Back to {groupName}', { groupName: group.name })}
    </BackLink>
  );
}
