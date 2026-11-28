import { notFound } from 'next/navigation';

import { addGift } from '@/gifts/actions/addGift';
import { deleteGift } from '@/gifts/actions/deleteGift';
import { importAmazonWishlist } from '@/gifts/actions/importAmazonWishlist';
import { updateGift } from '@/gifts/actions/updateGift';
import { GiftsProvider } from '@/gifts/GiftsProvider';
import { getGiftsByWishlistIds } from '@/gifts/queries/getGiftsByWishlistIds';
import type { Language } from '@/i18n/types';
import { buyGift } from '@/purchases/actions/buyGift';
import { joinGroupPurchase } from '@/purchases/actions/joinGroupPurchase';
import { leavePurchase } from '@/purchases/actions/leavePurchase';
import { proposeGroupPurchase } from '@/purchases/actions/proposeGroupPurchase';
import { PurchasesProvider } from '@/purchases/PurchasesProvider';
import { getPurchasesByGiftIds } from '@/purchases/queries/getPurchasesByGiftIds';
import { getUsersByIds } from '@/users/queries/getUsersByIds';
import { requireCurrentUser } from '@/users/queries/requireCurrentUser';
import { UsersProvider } from '@/users/UsersProvider';
import { deleteWishlist } from '@/wishlists/actions/deleteWishlist';
import { OwnerWishlist } from '@/wishlists/page/components/OwnerWishlist';
import { VisitorWishlist } from '@/wishlists/page/components/VisitorWishlist';
import { getWishlist } from '@/wishlists/queries/getWishlist';
import { WishlistsProvider } from '@/wishlists/WishlistsProvider';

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
