'use client';

import { useWishlistGifts } from '@/frontend/gifts/GiftsProvider';
import { useLanguage } from '@/frontend/i18n/LanguageProvider';
import { useTranslate } from '@/frontend/i18n/useTranslate';
import { Panel } from '@/frontend/Panel';
import { usePurchases } from '@/frontend/purchases/PurchasesProvider';
import { SubmitButton } from '@/frontend/SubmitButton';
import {
  useCurrentUser,
  useUserDisplayNames,
} from '@/frontend/users/UsersProvider';
import { formatPriceShareOrNull } from '@/frontend/wishlists/WishlistPageLoader/VisitorWishlist/utils/formatPriceShareOrNull';
import { isPurchaseComplete } from '@/frontend/wishlists/WishlistPageLoader/VisitorWishlist/utils/isPurchaseComplete';
import type { Gift } from '@/shared/gifts/types';
import type { Purchase } from '@/shared/purchases/types';

export function GroupPurchaseProposals({ wishlistId }: { wishlistId: number }) {
  const translate = useTranslate();
  const gifts = useWishlistGifts(wishlistId);
  const { purchases } = usePurchases();
  const openPurchases = purchases.filter(
    (purchase) => !isPurchaseComplete(purchase)
  );
  const proposedGifts = gifts.filter((gift) =>
    openPurchases.some((purchase) => purchase.giftId === gift.id)
  );
  if (proposedGifts.length === 0) {
    return null;
  }

  return (
    <Panel title={translate('Group purchase proposals')}>
      <ul className="flex flex-col gap-2">
        {proposedGifts.map((gift) => (
          <GroupPurchaseProposal
            gift={gift}
            key={gift.id}
            purchase={
              openPurchases.find((purchase) => purchase.giftId === gift.id) ??
              null
            }
          />
        ))}
      </ul>
    </Panel>
  );
}

function GroupPurchaseProposal({
  gift,
  purchase,
}: {
  gift: Gift;
  purchase: Purchase | null;
}) {
  const translate = useTranslate();
  const language = useLanguage();
  const currentUser = useCurrentUser();
  const { joinGroupPurchase, leavePurchase } = usePurchases();
  const buyerNames = useUserDisplayNames(purchase?.buyerIds ?? []);
  if (!purchase) {
    return null;
  }
  const share = formatPriceShareOrNull(
    gift.price,
    gift.currency,
    purchase.requiredBuyerCount,
    language
  );
  const isParticipant =
    currentUser !== null && purchase.buyerIds.includes(currentUser.id);

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface p-3">
      <div className="flex min-w-0 flex-col">
        <span className="truncate font-serif font-bold">{gift.title}</span>
        <span className="text-sm text-pine-muted">
          {translate(
            '{buyerNames} · {buyerCount} of {requiredBuyerCount} people',
            {
              buyerCount: purchase.buyerIds.length,
              buyerNames: buyerNames.join(', '),
              requiredBuyerCount: purchase.requiredBuyerCount,
            }
          )}
        </span>
        {share && (
          <span className="text-sm text-pine-muted">
            {translate('About {share} per person', { share })}
          </span>
        )}
      </div>
      {isParticipant ? (
        <form action={leavePurchase.bind(null, gift.id)}>
          <SubmitButton variant="secondary">{translate('Leave')}</SubmitButton>
        </form>
      ) : (
        <form action={joinGroupPurchase.bind(null, gift.id)}>
          <SubmitButton>{translate('Join')}</SubmitButton>
        </form>
      )}
    </li>
  );
}
