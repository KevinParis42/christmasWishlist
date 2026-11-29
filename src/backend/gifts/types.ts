import type { Currency } from '@/shared/gifts/types';

export type AmazonWishlistGift = {
  currency: Currency;
  imageUrl: string | null;
  note: string | null;
  price: number | null;
  title: string;
  url: string;
};
