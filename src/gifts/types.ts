import type { TranslationKey } from '@/i18n/types';

export type Gift = {
  id: number;
  note: string | null;
  price: string | null;
  title: string;
  url: string | null;
  wishlistId: number;
};

export type GiftPurchase = { giftId: number; purchasedById: number };

export type AmazonImportState = {
  errorKey: TranslationKey | null;
  importedGiftCount: number | null;
};

export type AmazonImportAction = (
  previousState: AmazonImportState,
  formData: FormData
) => Promise<AmazonImportState>;

export type AmazonWishlistGift = {
  note: string | null;
  price: string | null;
  title: string;
  url: string;
};
