import { getLanguageFromParams } from '@/i18n/getLanguageFromParams';
import { WishlistPageLoader } from '@/wishlists/page/WishlistPageLoader';

export default async function WishlistPage({
  params,
}: PageProps<'/[lang]/wishlists/[wishlistId]'>) {
  return (
    <WishlistPageLoader
      language={await getLanguageFromParams(params)}
      wishlistId={(await params).wishlistId}
    />
  );
}
