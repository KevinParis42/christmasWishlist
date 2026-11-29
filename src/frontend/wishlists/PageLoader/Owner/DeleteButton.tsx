'use client';

import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';
import { useWishlists } from '@/frontend/wishlists/Provider';

export function DeleteButton({ wishlistId }: { wishlistId: number }) {
  const translate = useTranslate();
  const { deleteWishlist } = useWishlists();

  return (
    <form action={deleteWishlist.bind(null, wishlistId)}>
      <SubmitButton variant="danger">
        {translate('Delete this list')}
      </SubmitButton>
    </form>
  );
}
