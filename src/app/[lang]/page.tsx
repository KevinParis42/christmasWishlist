import { getLanguageFromParams } from '@/i18n/getLanguageFromParams';
import { WishlistOverviewLoader } from '@/wishlistOverview/WishlistOverviewLoader';

export default async function Home({ params }: PageProps<'/[lang]'>) {
  return (
    <WishlistOverviewLoader language={await getLanguageFromParams(params)} />
  );
}
