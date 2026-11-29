import type { AmazonImportState } from '@/shared/gifts/types';

export type AmazonImportAction = (
  previousState: AmazonImportState,
  formData: FormData
) => Promise<AmazonImportState>;
