'use client';

import { useTranslate } from '@/frontend/i18n/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';
import { useWishlists } from '@/frontend/wishlists/WishlistsProvider';

export function DeleteWishlistButton({ wishlistId }: { wishlistId: number }) {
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
