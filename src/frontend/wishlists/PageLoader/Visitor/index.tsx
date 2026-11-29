'use client';

import { useWishlistGifts } from '@/frontend/gifts/Provider';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { useGiftPurchase } from '@/frontend/purchases/Provider';
import { useUserDisplayName } from '@/frontend/users/Provider';
import { GiftDetails } from '@/frontend/wishlists/PageLoader/GiftDetails';
import {
  GiftList,
  GiftListItem,
} from '@/frontend/wishlists/PageLoader/GiftList';
import { GiftListToolbar } from '@/frontend/wishlists/PageLoader/GiftListToolbar';
import { useGiftListDisplay } from '@/frontend/wishlists/PageLoader/hooks/useGiftListDisplay';
import { Title } from '@/frontend/wishlists/PageLoader/Title';
import { sortGifts } from '@/frontend/wishlists/PageLoader/utils/sortGifts';
import { GiftPurchaseControl } from '@/frontend/wishlists/PageLoader/Visitor/GiftPurchaseControl';
import { GroupPurchaseProposals } from '@/frontend/wishlists/PageLoader/Visitor/GroupPurchaseProposals';
import { isPurchaseComplete } from '@/frontend/wishlists/PageLoader/Visitor/utils/isPurchaseComplete';
import { useWishlist } from '@/frontend/wishlists/Provider';
import type { Gift } from '@/shared/gifts/types';

export function Visitor({ wishlistId }: { wishlistId: number }) {
  const translate = useTranslate();
  const wishlist = useWishlist(wishlistId);
  const { sort, view } = useGiftListDisplay();
  const gifts = sortGifts(useWishlistGifts(wishlistId), sort);
  const ownerName =
    useUserDisplayName(wishlist?.ownerId ?? null) ?? translate('Someone');
  if (!wishlist) {
    return null;
  }

  return (
    <div className="flex flex-col gap-8">
      <header>
        <Title>{wishlist.title}</Title>
        <p className="text-sm text-pine-muted">
          {translate(
            "{ownerName}'s list. {ownerName} can't see which gifts are bought.",
            { ownerName }
          )}
        </p>
      </header>
      {gifts.length === 0 && (
        <p className="text-sm text-pine-muted">
          {translate("{ownerName} hasn't added any gift yet.", { ownerName })}
        </p>
      )}
      <GroupPurchaseProposals wishlistId={wishlistId} />
      <GiftListToolbar />
      <GiftList view={view}>
        {gifts.map((gift) => (
          <VisitorGiftListItem gift={gift} key={gift.id} />
        ))}
      </GiftList>
    </div>
  );
}

function VisitorGiftListItem({ gift }: { gift: Gift }) {
  const giftPurchase = useGiftPurchase(gift.id);

  return (
    <GiftListItem>
      <GiftDetails
        gift={gift}
        isBought={giftPurchase !== null && isPurchaseComplete(giftPurchase)}
      />
      <GiftPurchaseControl gift={gift} />
    </GiftListItem>
  );
}
