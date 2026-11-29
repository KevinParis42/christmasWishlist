import { getGiftsByWishlistIds } from '@/backend/gifts/queries/getGiftsByWishlistIds';
import { getUsersByIds } from '@/backend/users/queries/getUsersByIds';
import { requireCurrentUser } from '@/backend/users/queries/requireCurrentUser';
import { createWishlist } from '@/backend/wishlists/actions/createWishlist';
import { getWishlists } from '@/backend/wishlists/queries/getWishlists';
import { GiftsProvider } from '@/frontend/gifts/GiftsProvider';
import { UsersProvider } from '@/frontend/users/UsersProvider';
import { WishlistOverview } from '@/frontend/wishlists/WishlistOverviewLoader/WishlistOverview';
import { WishlistsProvider } from '@/frontend/wishlists/WishlistsProvider';
import type { Language } from '@/shared/i18n/types';

export async function WishlistOverviewLoader({
  language,
}: {
  language: Language;
}) {
  const currentUser = await requireCurrentUser(language, '/');
  const wishlists = await getWishlists();
  const [gifts, users] = await Promise.all([
    getGiftsByWishlistIds(wishlists.map((wishlist) => wishlist.id)),
    getUsersByIds([...new Set(wishlists.map((wishlist) => wishlist.ownerId))]),
  ]);

  return (
    <UsersProvider currentUser={currentUser} users={users}>
      <WishlistsProvider
        createWishlist={createWishlist.bind(null, language)}
        wishlists={wishlists}
      >
        <GiftsProvider gifts={gifts}>
          <WishlistOverview />
        </GiftsProvider>
      </WishlistsProvider>
    </UsersProvider>
  );
}
