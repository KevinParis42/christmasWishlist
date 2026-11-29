import { getByWishlistIds } from '@/backend/gifts/queries/getByWishlistIds';
import { getByGiftIds } from '@/backend/purchases/queries/getByGiftIds';
import { getByIds } from '@/backend/users/queries/getByIds';
import { requireCurrent } from '@/backend/users/queries/requireCurrent';
import { create } from '@/backend/wishlists/actions/create';
import { getAll } from '@/backend/wishlists/queries/getAll';
import { Provider as GiftsProvider } from '@/frontend/gifts/Provider';
import { Provider as PurchasesProvider } from '@/frontend/purchases/Provider';
import { Provider as UsersProvider } from '@/frontend/users/Provider';
import { Overview } from '@/frontend/wishlists/OverviewLoader/Overview';
import { Provider as WishlistsProvider } from '@/frontend/wishlists/Provider';
import type { Language } from '@/shared/i18n/types';

export async function OverviewLoader({ language }: { language: Language }) {
  const currentUser = await requireCurrent(language, '/');
  const wishlists = await getAll();
  const [gifts, users] = await Promise.all([
    getByWishlistIds(wishlists.map((wishlist) => wishlist.id)),
    getByIds([...new Set(wishlists.map((wishlist) => wishlist.ownerId))]),
  ]);
  const otherWishlistIds = wishlists
    .filter((wishlist) => wishlist.ownerId !== currentUser.id)
    .map((wishlist) => wishlist.id);
  const purchases = await getByGiftIds(
    gifts
      .filter((gift) => otherWishlistIds.includes(gift.wishlistId))
      .map((gift) => gift.id)
  );

  return (
    <UsersProvider currentUser={currentUser} users={users}>
      <WishlistsProvider
        createWishlist={create.bind(null, language)}
        wishlists={wishlists}
      >
        <GiftsProvider gifts={gifts}>
          <PurchasesProvider purchases={purchases}>
            <Overview />
          </PurchasesProvider>
        </GiftsProvider>
      </WishlistsProvider>
    </UsersProvider>
  );
}
