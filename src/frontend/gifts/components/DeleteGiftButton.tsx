'use client';

import { SubmitButton } from '@/frontend/components/SubmitButton';
import { useGifts } from '@/frontend/gifts/GiftsProvider';
import { useTranslate } from '@/frontend/i18n/useTranslate';

export function DeleteGiftButton({ giftId }: { giftId: number }) {
  const translate = useTranslate();
  const { deleteGift } = useGifts();

  return (
    <form action={deleteGift.bind(null, giftId)}>
      <SubmitButton variant="danger">{translate('Delete')}</SubmitButton>
    </form>
  );
}
