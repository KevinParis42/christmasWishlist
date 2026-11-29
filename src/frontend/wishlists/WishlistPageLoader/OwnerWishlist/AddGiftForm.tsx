'use client';

import { useGifts } from '@/frontend/gifts/GiftsProvider';
import { useTranslate } from '@/frontend/i18n/useTranslate';
import { Panel } from '@/frontend/Panel';
import { SubmitButton } from '@/frontend/SubmitButton';
import { GiftFormFields } from '@/frontend/wishlists/WishlistPageLoader/OwnerWishlist/GiftFormFields';

export function AddGiftForm() {
  const translate = useTranslate();
  const { addGift } = useGifts();

  return (
    <Panel title={translate('Add a gift')}>
      <form
        action={addGift}
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
      >
        <GiftFormFields />
        <div className="sm:col-span-2 lg:col-span-1">
          <SubmitButton>{translate('Add')}</SubmitButton>
        </div>
      </form>
    </Panel>
  );
}
