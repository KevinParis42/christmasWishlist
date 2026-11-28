'use client';

import { useState } from 'react';

import { Button } from '@/components/Button';
import { SubmitButton } from '@/components/SubmitButton';
import { DeleteGiftButton } from '@/gifts/components/DeleteGiftButton';
import { GiftDetails } from '@/gifts/components/GiftDetails';
import { GiftFormFields } from '@/gifts/components/GiftFormFields';
import { useGifts } from '@/gifts/GiftsProvider';
import type { Gift } from '@/gifts/types';
import { useTranslate } from '@/i18n/useTranslate';
import { GiftListItem } from '@/wishlists/page/components/GiftList';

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
