import type { TranslationKey } from '@/i18n/types';

export type User = { displayName: string; id: number };

export type AuthFormState = { errorKey: TranslationKey | null };

export type AuthAction = (
  previousState: AuthFormState,
  formData: FormData
) => Promise<AuthFormState>;
