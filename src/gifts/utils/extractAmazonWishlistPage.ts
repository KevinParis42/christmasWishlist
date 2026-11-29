import { type HTMLElement, parse } from 'node-html-parser';

import type { AmazonWishlistGift } from '@/gifts/types';
import { getAmazonCurrency } from '@/gifts/utils/getAmazonCurrency';
import { getHttpUrlOrNull } from '@/gifts/utils/getHttpUrlOrNull';
import { getPriceAmountOrNull } from '@/gifts/utils/getPriceAmountOrNull';
import { getTrimmedTextOrNull } from '@/utils/getTrimmedTextOrNull';

export function extractAmazonWishlistPage(html: string, pageUrl: string) {
  const document = parse(html);
  const nextPagePath = document
    .querySelector('input[name="showMoreUrl"]')
    ?.getAttribute('value');

  return {
    gifts: document
      .querySelectorAll('[data-itemid]')
      .map((item) => extractAmazonWishlistGift(item, pageUrl))
      .filter((gift) => gift !== null),
    // Past the last page, Amazon serves the first page again instead of stopping.
    nextPageUrl:
      nextPagePath && !document.getElementById('endOfListMarker')
        ? new URL(nextPagePath, pageUrl).href
        : null,
  };
}

function extractAmazonWishlistGift(
  item: HTMLElement,
  pageUrl: string
): AmazonWishlistGift | null {
  const productLink = item.querySelector('a[href^="/dp/"][title]');
  const productId = productLink
    ?.getAttribute('href')
    ?.match(/^\/dp\/([A-Z0-9]+)/)?.[1];
  const title = getTrimmedTextOrNull(
    productLink?.getAttribute('title') ?? null
  );
  if (!productId || !title) {
    return null;
  }
  return {
    currency: getAmazonCurrency(new URL(pageUrl).hostname),
    imageUrl: getHttpUrlOrNull(
      item.querySelector('img')?.getAttribute('src') ?? null
    ),
    note: getTrimmedTextOrNull(
      item.querySelector('[id^="itemComment_"]')?.text ?? null
    ),
    price:
      getAmazonDataPriceOrNull(item.getAttribute('data-price')) ??
      getPriceAmountOrNull(
        item.querySelector('.a-price .a-offscreen')?.text ?? null
      ),
    title,
    url: new URL(`/dp/${productId}`, pageUrl).href,
  };
}

// Amazon sends some visitors a page with no displayed price, only data-price ("-Infinity" when not sold new).
function getAmazonDataPriceOrNull(dataPrice: string | undefined) {
  const price = Number(dataPrice);
  return dataPrice && Number.isFinite(price) && price > 0 ? price : null;
}
