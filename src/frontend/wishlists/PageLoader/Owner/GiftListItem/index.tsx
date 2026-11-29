'use client';

import { useState } from 'react';

import { useGifts } from '@/frontend/gifts/Provider';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';
import { Button } from '@/frontend/wishlists/PageLoader/Button';
import { GiftDetails } from '@/frontend/wishlists/PageLoader/GiftDetails';
import { GiftListItem as ListItem } from '@/frontend/wishlists/PageLoader/GiftList';
import { GiftFormFields } from '@/frontend/wishlists/PageLoader/Owner/GiftFormFields';
import { DeleteButton } from '@/frontend/wishlists/PageLoader/Owner/GiftListItem/DeleteButton';
import type { Gift } from '@/shared/gifts/types';

export function GiftListItem({ gift }: { gift: Gift }) {
  const translate = useTranslate();
  const { updateGift } = useGifts();
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <ListItem>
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
      </ListItem>
    );
  }
  return (
    <ListItem>
      <GiftDetails gift={gift} />
      <div className="flex shrink-0 flex-wrap gap-2">
        <Button onClick={() => setIsEditing(true)}>{translate('Edit')}</Button>
        <DeleteButton giftId={gift.id} />
      </div>
    </ListItem>
  );
}
