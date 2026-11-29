'use client';

import { useGifts } from '@/frontend/gifts/Provider';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';

export function DeleteButton({ giftId }: { giftId: number }) {
  const translate = useTranslate();
  const { deleteGift } = useGifts();

  return (
    <form action={deleteGift.bind(null, giftId)}>
      <SubmitButton variant="danger">{translate('Delete')}</SubmitButton>
    </form>
  );
}
