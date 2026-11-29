import type { GIFT_SORTS } from '@/frontend/gifts/constants';
import type { AmazonImportState } from '@/shared/gifts/types';

export type GiftSort = (typeof GIFT_SORTS)[number];

export type AmazonImportAction = (
  previousState: AmazonImportState,
  formData: FormData
) => Promise<AmazonImportState>;
