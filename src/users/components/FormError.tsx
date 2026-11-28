'use client';

import { useTranslate } from '@/i18n/useTranslate';
import { MINIMUM_PASSWORD_LENGTH } from '@/users/constants';
import type { AuthFormState } from '@/users/types';

export function FormError({ errorKey }: AuthFormState) {
  const translate = useTranslate();
  if (!errorKey) {
    return null;
  }
  return (
    <p className="text-sm text-red-600" role="alert">
      {translate(errorKey, { minimumLength: MINIMUM_PASSWORD_LENGTH })}
    </p>
  );
}
