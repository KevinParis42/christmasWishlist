import type { AuthFormState } from '@/shared/users/types';

export type AuthAction = (
  previousState: AuthFormState,
  formData: FormData
) => Promise<AuthFormState>;
