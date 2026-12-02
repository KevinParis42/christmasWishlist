'use client';

import { useState } from 'react';

import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { useLanguage } from '@/frontend/i18n/LanguageProvider';
import { useGiftPurchase, usePurchases } from '@/frontend/purchases/Provider';
import { isPurchaseComplete } from '@/frontend/purchases/utils/isPurchaseComplete';
import { SubmitButton } from '@/frontend/SubmitButton';
import { useCurrentUser, useUserDisplayNames } from '@/frontend/users/Provider';
import { Button } from '@/frontend/wishlists/PageLoader/Button';
import { BuyTogetherDialog } from '@/frontend/wishlists/PageLoader/Visitor/GiftPurchaseControl/BuyTogetherDialog';
import type { Gift } from '@/shared/gifts/types';

export function GiftPurchaseControl({ gift }: { gift: Gift }) {
  const translate = useTranslate();
  const language = useLanguage();
  const currentUser = useCurrentUser();
  const purchase = useGiftPurchase(gift.id);
  const otherBuyerNames = useUserDisplayNames(
    purchase?.buyerIds.filter((buyerId) => buyerId !== currentUser?.id) ?? []
  );
  const listFormat = new Intl.ListFormat(language, { type: 'conjunction' });

  if (!purchase) {
    return <AvailableGiftControl gift={gift} />;
  }
  const isBuyer =
    currentUser !== null && purchase.buyerIds.includes(currentUser.id);
  if (!isPurchaseComplete(purchase)) {
    return (
      <div className="flex shrink-0 flex-col items-start gap-2">
        <StatusBadge>
          {translate('Group purchase: {buyerCount} of {requiredBuyerCount}', {
            buyerCount: purchase.buyerIds.length,
            requiredBuyerCount: purchase.requiredBuyerCount,
          })}
        </StatusBadge>
        {!isBuyer && <BuyAloneForm giftId={gift.id} />}
      </div>
    );
  }
  if (!isBuyer) {
    return (
      <StatusBadge>
        {translate('Bought by {buyerName}', {
          buyerName:
            otherBuyerNames.length > 0
              ? listFormat.format(otherBuyerNames)
              : translate('Someone'),
        })}
      </StatusBadge>
    );
  }
  return (
    <PurchaseByYouControl giftId={gift.id}>
      {otherBuyerNames.length > 0
        ? translate('You bought it with {buyerNames}', {
            buyerNames: listFormat.format(otherBuyerNames),
          })
        : translate('You bought it')}
    </PurchaseByYouControl>
  );
}

function AvailableGiftControl({ gift }: { gift: Gift }) {
  const translate = useTranslate();
  const [isBuyTogetherDialogOpen, setIsBuyTogetherDialogOpen] = useState(false);

  return (
    <div className="flex shrink-0 flex-wrap gap-2">
      <BuyAloneForm giftId={gift.id} />
      <Button onClick={() => setIsBuyTogetherDialogOpen(true)}>
        {translate('Buy together')}
      </Button>
      {isBuyTogetherDialogOpen && (
        <BuyTogetherDialog
          gift={gift}
          onClose={() => setIsBuyTogetherDialogOpen(false)}
        />
      )}
    </div>
  );
}

function BuyAloneForm({ giftId }: { giftId: number }) {
  const translate = useTranslate();
  const { buyGift } = usePurchases();

  return (
    <form action={buyGift.bind(null, giftId)}>
      <SubmitButton>{translate("I'll buy it")}</SubmitButton>
    </form>
  );
}

function PurchaseByYouControl({
  children,
  giftId,
}: {
  children: string;
  giftId: number;
}) {
  const translate = useTranslate();
  const { leavePurchase } = usePurchases();

  return (
    <div className="flex shrink-0 flex-col items-end gap-2">
      <BoughtByYouBadge>{children}</BoughtByYouBadge>
      <form action={leavePurchase.bind(null, giftId)}>
        <SubmitButton variant="secondary">
          {translate('Cancel my purchase')}
        </SubmitButton>
      </form>
    </div>
  );
}

function StatusBadge({ children }: { children: string }) {
  return (
    <span className="shrink-0 self-start rounded-full bg-sand px-3 py-1 text-sm text-pine-muted">
      {children}
    </span>
  );
}

function BoughtByYouBadge({ children }: { children: string }) {
  return (
    <span className="shrink-0 self-start rounded-full bg-holly-light px-3 py-1 text-sm text-holly">
      {children}
    </span>
  );
}
