import type { AmazonWishlistGift } from '@/backend/gifts/types';
import { extractAmazonWishlistPage } from '@/backend/gifts/utils/extractAmazonWishlistPage';

const MAXIMUM_PAGE_COUNT = 20;

const BROWSER_HEADERS = {
  'accept-language': 'fr-FR,fr;q=0.9,en;q=0.8',
  'user-agent':
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
};

export async function fetchAmazonWishlistGifts(
  wishlistUrl: string
): Promise<AmazonWishlistGift[] | null> {
  const gifts = await fetchAmazonWishlistPages(wishlistUrl, MAXIMUM_PAGE_COUNT);
  return gifts && [...new Map(gifts.map((gift) => [gift.url, gift])).values()];
}

async function fetchAmazonWishlistPages(
  pageUrl: string,
  remainingPageCount: number
): Promise<AmazonWishlistGift[] | null> {
  const response = await fetch(pageUrl, {
    headers: BROWSER_HEADERS,
    signal: AbortSignal.timeout(10_000),
  });
  const html = await response.text();
  if (!response.ok || html.includes('validateCaptcha')) {
    return null;
  }
  const page = extractAmazonWishlistPage(html, pageUrl);
  if (!page.nextPageUrl || remainingPageCount <= 1) {
    return page.gifts;
  }
  const nextGifts = await fetchAmazonWishlistPages(
    page.nextPageUrl,
    remainingPageCount - 1
  );
  return nextGifts && [...page.gifts, ...nextGifts];
}
