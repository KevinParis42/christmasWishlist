'use client';

import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';
import { useWishlists } from '@/frontend/wishlists/Provider';
import { MAXIMUM_WISHLIST_TITLE_LENGTH } from '@/shared/wishlists/constants';

export function CreateForm() {
  const translate = useTranslate();
  const { createWishlist } = useWishlists();

  return (
    <form action={createWishlist} className="flex flex-wrap gap-2">
      <input
        aria-label={translate('New list name')}
        className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 py-2 text-sm"
        maxLength={MAXIMUM_WISHLIST_TITLE_LENGTH}
        name="title"
        placeholder={translate('Christmas 2026')}
      />
      <SubmitButton>{translate('Create a list')}</SubmitButton>
    </form>
  );
}
