import type { TranslationKey } from '@/shared/i18n/types';

export type Wishlist = {
  groupId: number;
  id: number;
  ownerId: number;
  title: string;
};

export type RenameFormState = { errorKey: TranslationKey | null };
