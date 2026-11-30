'use client';

import { useState } from 'react';

import {
  BUTTON_CLASS_NAME,
  BUTTON_VARIANT_CLASS_NAMES,
} from '@/frontend/constants';
import { useGroup, useGroups } from '@/frontend/groups/Provider';
import { useLocalizedPath } from '@/frontend/i18n/hooks/useLocalizedPath';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { Panel } from '@/frontend/Panel';
import { SubmitButton } from '@/frontend/SubmitButton';
import { useCurrentUser } from '@/frontend/users/Provider';

export function InvitationPanel({ groupId }: { groupId: number }) {
  const translate = useTranslate();
  const localizePath = useLocalizedPath();
  const group = useGroup(groupId);
  const { regenerateInviteLink } = useGroups();
  const isCreator = group?.creatorId === useCurrentUser()?.id;
  const [isCopied, setIsCopied] = useState(false);

  if (!group) {
    return null;
  }
  return (
    <Panel title={translate('Invite to the group')}>
      <p className="text-sm text-pine-muted">
        {translate(
          'Anyone with this link can join the group and see its lists.'
        )}
      </p>
      <button
        className={`${BUTTON_CLASS_NAME} ${BUTTON_VARIANT_CLASS_NAMES.secondary}`}
        onClick={async () => {
          await navigator.clipboard.writeText(
            `${window.location.origin}${localizePath(`/groups/join/${group.inviteToken}`)}`
          );
          setIsCopied(true);
        }}
        type="button"
      >
        {isCopied
          ? translate('Invitation link copied ✓')
          : translate('Copy the invitation link')}
      </button>
      {isCreator && (
        <form
          action={async () => {
            await regenerateInviteLink(group.id);
            setIsCopied(false);
          }}
          className="flex flex-col gap-2"
        >
          <SubmitButton variant="secondary">
            {translate('Regenerate the link')}
          </SubmitButton>
          <p className="text-xs text-pine-muted">
            {translate('The old link will stop working.')}
          </p>
        </form>
      )}
    </Panel>
  );
}
