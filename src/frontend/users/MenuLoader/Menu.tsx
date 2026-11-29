'use client';

import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';
import { useCurrentUser } from '@/frontend/users/Provider';

export function Menu({ logOut }: { logOut: () => Promise<void> }) {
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
