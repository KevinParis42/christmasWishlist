'use client';

import { CenteredCard } from '@/frontend/CenteredCard';
import { useGroup, useGroups } from '@/frontend/groups/Provider';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';

export function Invitation({ groupId }: { groupId: number }) {
  const translate = useTranslate();
  const group = useGroup(groupId);
  const { joinGroup } = useGroups();

  if (!group) {
    return null;
  }
  return (
    <CenteredCard
      title={translate('Join {groupName}', { groupName: group.name })}
    >
      <p className="text-sm text-pine-muted">
        {group.memberCount > 1
          ? translate(
              '{memberCount} members are already sharing their lists here.',
              { memberCount: group.memberCount }
            )
          : translate(
              '{memberCount} member is already sharing their lists here.',
              { memberCount: group.memberCount }
            )}
      </p>
      <form action={joinGroup}>
        <SubmitButton>{translate('Join the group')}</SubmitButton>
      </form>
    </CenteredCard>
  );
}
