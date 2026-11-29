import type { CURRENCIES, GIFT_SORTS } from '@/gifts/constants';
import type { TranslationKey } from '@/i18n/types';

export type Currency = (typeof CURRENCIES)[number];

export type Gift = {
  currency: Currency;
  id: number;
  imageUrl: string | null;
  note: string | null;
  price: number | null;
  title: string;
  url: string | null;
  wishlistId: number;
};

export type AmazonImportState = {
  completedGiftCount: number | null;
  errorKey: TranslationKey | null;
  importedGiftCount: number | null;
};

export type AmazonImportAction = (
  previousState: AmazonImportState,
  formData: FormData
) => Promise<AmazonImportState>;

export type AmazonWishlistGift = {
  currency: Currency;
  imageUrl: string | null;
  note: string | null;
  price: number | null;
  title: string;
  url: string;
};

export type GiftSort = (typeof GIFT_SORTS)[number];
