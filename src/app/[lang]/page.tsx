import { getLanguageFromParams } from '@/frontend/i18n/getLanguageFromParams';
import { WishlistOverviewLoader } from '@/frontend/wishlists/overview/WishlistOverviewLoader';

export default async function Home({ params }: PageProps<'/[lang]'>) {
  return (
    <WishlistOverviewLoader language={await getLanguageFromParams(params)} />
  );
}
