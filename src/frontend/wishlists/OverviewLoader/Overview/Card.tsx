'use client';

import Link from 'next/link';

import { useWishlistGifts } from '@/frontend/gifts/Provider';
import { useLocalizedPath } from '@/frontend/i18n/hooks/useLocalizedPath';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { usePurchases } from '@/frontend/purchases/Provider';
import { useCurrentUser, useUserDisplayName } from '@/frontend/users/Provider';
import { isPurchaseComplete } from '@/frontend/wishlists/utils/isPurchaseComplete';
import type { Wishlist } from '@/shared/wishlists/types';

export function Card({ wishlist }: { wishlist: Wishlist }) {
  const localizePath = useLocalizedPath();
  const translate = useTranslate();
  const ownerName =
    useUserDisplayName(wishlist.ownerId) ?? translate('Someone');
  const gifts = useWishlistGifts(wishlist.id);
  const boughtGiftCount = usePurchases()
    .purchases.filter(isPurchaseComplete)
    .filter((purchase) =>
      gifts.some((gift) => gift.id === purchase.giftId)
    ).length;
  const canShowBoughtGiftCount =
    wishlist.ownerId !== useCurrentUser()?.id && gifts.length > 0;

  return (
    <li>
      <Link
        className="flex flex-col gap-1 rounded-3xl bg-surface p-5 shadow-sm ring-berry hover:ring-2"
        href={localizePath(`/wishlists/${wishlist.id}`)}
      >
        <span className="font-serif text-lg font-bold">{wishlist.title}</span>
        <span className="text-sm text-pine-muted">
          {canShowBoughtGiftCount ? (
            <BoughtGiftCount
              boughtGiftCount={boughtGiftCount}
              giftCount={gifts.length}
              ownerName={ownerName}
            />
          ) : (
            <GiftCount giftCount={gifts.length} ownerName={ownerName} />
          )}
        </span>
      </Link>
    </li>
  );
}

function GiftCount({
  giftCount,
  ownerName,
}: {
  giftCount: number;
  ownerName: string;
}) {
  const translate = useTranslate();

  return giftCount > 1
    ? translate('{ownerName} · {giftCount} gifts', { giftCount, ownerName })
    : translate('{ownerName} · {giftCount} gift', { giftCount, ownerName });
}

function BoughtGiftCount({
  boughtGiftCount,
  giftCount,
  ownerName,
}: {
  boughtGiftCount: number;
  giftCount: number;
  ownerName: string;
}) {
  const translate = useTranslate();

  return giftCount > 1
    ? translate('{ownerName} · {boughtGiftCount}/{giftCount} gifts bought', {
        boughtGiftCount,
        giftCount,
        ownerName,
      })
    : translate('{ownerName} · {boughtGiftCount}/{giftCount} gift bought', {
        boughtGiftCount,
        giftCount,
        ownerName,
      });
}
