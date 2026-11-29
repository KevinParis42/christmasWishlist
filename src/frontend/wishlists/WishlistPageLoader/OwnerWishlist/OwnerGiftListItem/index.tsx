'use client';

import { useState } from 'react';

import { useGifts } from '@/frontend/gifts/GiftsProvider';
import { useTranslate } from '@/frontend/i18n/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';
import { Button } from '@/frontend/wishlists/WishlistPageLoader/Button';
import { GiftDetails } from '@/frontend/wishlists/WishlistPageLoader/GiftDetails';
import { GiftListItem } from '@/frontend/wishlists/WishlistPageLoader/GiftList';
import { GiftFormFields } from '@/frontend/wishlists/WishlistPageLoader/OwnerWishlist/GiftFormFields';
import { DeleteGiftButton } from '@/frontend/wishlists/WishlistPageLoader/OwnerWishlist/OwnerGiftListItem/DeleteGiftButton';
import type { Gift } from '@/shared/gifts/types';

export function OwnerGiftListItem({ gift }: { gift: Gift }) {
  const translate = useTranslate();
  const { updateGift } = useGifts();
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <GiftListItem>
        <form
          action={async (formData) => {
            await updateGift(gift.id, formData);
            setIsEditing(false);
          }}
          className="grid w-full gap-3"
        >
          <GiftFormFields gift={gift} />
          <div className="flex flex-wrap gap-2">
            <SubmitButton>{translate('Save')}</SubmitButton>
            <Button onClick={() => setIsEditing(false)}>
              {translate('Cancel')}
            </Button>
          </div>
        </form>
      </GiftListItem>
    );
  }
  return (
    <GiftListItem>
      <GiftDetails gift={gift} />
      <div className="flex shrink-0 flex-wrap gap-2">
        <Button onClick={() => setIsEditing(true)}>{translate('Edit')}</Button>
        <DeleteGiftButton giftId={gift.id} />
      </div>
    </GiftListItem>
  );
}
