'use client';

import { SubmitButton } from '@/components/SubmitButton';
import { useTranslate } from '@/i18n/useTranslate';
import { useWishlists } from '@/wishlists/WishlistsProvider';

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
