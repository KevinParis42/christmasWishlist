'use client';

import { SubmitButton } from '@/components/SubmitButton';
import { useGiftPurchase, useGifts } from '@/gifts/GiftsProvider';
import { useTranslate } from '@/i18n/useTranslate';
import { useCurrentUser, useUserDisplayName } from '@/users/UsersProvider';

export function GiftPurchaseControl({ giftId }: { giftId: number }) {
  const translate = useTranslate();
  const { cancelGiftPurchase, markGiftPurchased } = useGifts();
  const currentUser = useCurrentUser();
  const giftPurchase = useGiftPurchase(giftId);
  const buyerName =
    useUserDisplayName(giftPurchase?.purchasedById ?? null) ??
    translate('Someone');

  if (!giftPurchase) {
    return (
      <form action={markGiftPurchased.bind(null, giftId)} className="shrink-0">
        <SubmitButton>{translate("I'll buy it")}</SubmitButton>
      </form>
    );
  }
  if (giftPurchase.purchasedById !== currentUser?.id) {
    return (
      <span className="shrink-0 rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
        {translate('Bought by {buyerName}', { buyerName })}
      </span>
    );
  }
  return (
    <div className="flex shrink-0 flex-col items-end gap-2">
      <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-800 dark:bg-green-900 dark:text-green-100">
        {translate('You bought it')}
      </span>
      <form action={cancelGiftPurchase.bind(null, giftId)}>
        <SubmitButton variant="secondary">
          {translate('Cancel my purchase')}
        </SubmitButton>
      </form>
    </div>
  );
}
