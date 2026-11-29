'use client';

import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { MINIMUM_PASSWORD_LENGTH } from '@/shared/users/constants';
import type { AuthFormState } from '@/shared/users/types';

export function FormError({ errorKey }: AuthFormState) {
  const translate = useTranslate();
  if (!errorKey) {
    return null;
  }
  return (
    <p className="text-sm text-berry" role="alert">
      {translate(errorKey, { minimumLength: MINIMUM_PASSWORD_LENGTH })}
    </p>
  );
}
