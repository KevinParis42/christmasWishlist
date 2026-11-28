'use client';

import { SubmitButton } from '@/components/SubmitButton';
import { useTranslate } from '@/i18n/useTranslate';
import { useWishlists } from '@/wishlists/WishlistsProvider';

export function CreateWishlistForm() {
  const translate = useTranslate();
  const { createWishlist } = useWishlists();

  return (
    <form action={createWishlist} className="flex max-w-md gap-2">
      <input
        aria-label={translate('New list name')}
        className="min-w-0 flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        maxLength={100}
        name="title"
        placeholder={translate('Christmas 2026')}
      />
      <SubmitButton>{translate('Create a list')}</SubmitButton>
    </form>
  );
}
