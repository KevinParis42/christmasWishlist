import { notFound } from 'next/navigation';

import { addGift } from '@/backend/gifts/actions/addGift';
import { deleteGift } from '@/backend/gifts/actions/deleteGift';
import { importAmazonWishlist } from '@/backend/gifts/actions/importAmazonWishlist';
import { updateGift } from '@/backend/gifts/actions/updateGift';
import { getGiftsByWishlistIds } from '@/backend/gifts/queries/getGiftsByWishlistIds';
import { buyGift } from '@/backend/purchases/actions/buyGift';
import { joinGroupPurchase } from '@/backend/purchases/actions/joinGroupPurchase';
import { leavePurchase } from '@/backend/purchases/actions/leavePurchase';
import { proposeGroupPurchase } from '@/backend/purchases/actions/proposeGroupPurchase';
import { getPurchasesByGiftIds } from '@/backend/purchases/queries/getPurchasesByGiftIds';
import { getUsersByIds } from '@/backend/users/queries/getUsersByIds';
import { requireCurrentUser } from '@/backend/users/queries/requireCurrentUser';
import { deleteWishlist } from '@/backend/wishlists/actions/deleteWishlist';
import { getWishlist } from '@/backend/wishlists/queries/getWishlist';
import { GiftsProvider } from '@/frontend/gifts/GiftsProvider';
import { PurchasesProvider } from '@/frontend/purchases/PurchasesProvider';
import { UsersProvider } from '@/frontend/users/UsersProvider';
import { OwnerWishlist } from '@/frontend/wishlists/WishlistPageLoader/OwnerWishlist';
import { VisitorWishlist } from '@/frontend/wishlists/WishlistPageLoader/VisitorWishlist';
import { WishlistsProvider } from '@/frontend/wishlists/WishlistsProvider';
import type { Language } from '@/shared/i18n/types';

export async function WishlistPageLoader({
  language,
  wishlistId,
}: {
  language: Language;
  wishlistId: string;
}) {
  const currentUser = await requireCurrentUser(
    language,
    `/wishlists/${wishlistId}`
  );
  if (!/^\d+$/.test(wishlistId)) {
    notFound();
  }
  const wishlist = await getWishlist(Number(wishlistId));
  if (!wishlist) {
    notFound();
  }
  const gifts = await getGiftsByWishlistIds([wishlist.id]);

  if (wishlist.ownerId === currentUser.id) {
    return (
      <UsersProvider currentUser={currentUser} users={[currentUser]}>
        <WishlistsProvider
          deleteWishlist={deleteWishlist.bind(null, language)}
          wishlists={[wishlist]}
        >
          <GiftsProvider
            addGift={addGift.bind(null, wishlist.id)}
            deleteGift={deleteGift}
            gifts={gifts}
            importAmazonWishlist={importAmazonWishlist.bind(null, wishlist.id)}
            updateGift={updateGift}
          >
            <OwnerWishlist wishlistId={wishlist.id} />
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );
  }

  const purchases = await getPurchasesByGiftIds(gifts.map((gift) => gift.id));
  const users = await getUsersByIds([
    wishlist.ownerId,
    ...purchases.flatMap((purchase) => purchase.buyerIds),
  ]);
  return (
    <UsersProvider currentUser={currentUser} users={users}>
      <WishlistsProvider wishlists={[wishlist]}>
        <GiftsProvider gifts={gifts}>
          <PurchasesProvider
            buyGift={buyGift}
            joinGroupPurchase={joinGroupPurchase}
            leavePurchase={leavePurchase}
            proposeGroupPurchase={proposeGroupPurchase}
            purchases={purchases}
          >
            <VisitorWishlist wishlistId={wishlist.id} />
          </PurchasesProvider>
        </GiftsProvider>
      </WishlistsProvider>
    </UsersProvider>
  );
}
