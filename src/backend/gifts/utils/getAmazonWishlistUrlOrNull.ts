import { getHttpUrlOrNull } from '@/backend/gifts/utils/getHttpUrlOrNull';

const AMAZON_HOSTNAME_PATTERN =
  /^(www\.)?amazon\.(fr|de|it|es|nl|com|com\.be|co\.uk)$/;

export function getAmazonWishlistUrlOrNull(value: string | null) {
  const url = URL.parse(getHttpUrlOrNull(value) ?? '');
  if (!url || !AMAZON_HOSTNAME_PATTERN.test(url.hostname)) {
    return null;
  }
  const wishlistId = url.pathname.match(
    /\/wishlist\/(?:ls\/)?([A-Z0-9]+)/
  )?.[1];
  if (!wishlistId) {
    return null;
  }
  return `https://www.${url.hostname.replace(/^www\./, '')}/hz/wishlist/ls/${wishlistId}`;
}
