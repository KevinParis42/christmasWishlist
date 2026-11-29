import type { CURRENCIES } from '@/shared/gifts/constants';
import type { TranslationKey } from '@/shared/i18n/types';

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
