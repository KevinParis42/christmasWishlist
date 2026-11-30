'use client';

import { useGroups } from '@/frontend/groups/Provider';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';
import { MAXIMUM_GROUP_NAME_LENGTH } from '@/shared/groups/constants';

export function CreateForm() {
  const translate = useTranslate();
  const { createGroup } = useGroups();

  return (
    <form action={createGroup} className="flex flex-wrap gap-2">
      <input
        aria-label={translate('New group name')}
        className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 py-2 text-sm"
        maxLength={MAXIMUM_GROUP_NAME_LENGTH}
        name="name"
        placeholder={translate('Christmas with friends')}
      />
      <SubmitButton>{translate('Create a group')}</SubmitButton>
    </form>
  );
}
