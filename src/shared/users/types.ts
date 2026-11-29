import type { TranslationKey } from '@/shared/i18n/types';

export type User = { displayName: string; id: number };

export type AuthFormState = { errorKey: TranslationKey | null };
