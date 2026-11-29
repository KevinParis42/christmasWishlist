'use client';

import { SubmitButton } from '@/frontend/components/SubmitButton';
import { useTranslate } from '@/frontend/i18n/useTranslate';
import { useCurrentUser } from '@/frontend/users/UsersProvider';

export function UserMenu({ logOut }: { logOut: () => Promise<void> }) {
  const translate = useTranslate();
  const currentUser = useCurrentUser();
  if (!currentUser) {
    return null;
  }

  return (
    <form action={logOut} className="flex items-center gap-3 text-sm">
      <span>{currentUser.displayName}</span>
      <SubmitButton variant="secondary">{translate('Log out')}</SubmitButton>
    </form>
  );
}
