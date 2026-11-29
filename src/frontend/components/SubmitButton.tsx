'use client';

import type { ReactNode } from 'react';
import { useFormStatus } from 'react-dom';

import {
  BUTTON_CLASS_NAME,
  BUTTON_VARIANT_CLASS_NAMES,
} from '@/frontend/components/constants';
import { Spinner } from '@/frontend/components/Spinner';

export function SubmitButton({
  children,
  variant = 'primary',
}: {
  children: ReactNode;
  variant?: keyof typeof BUTTON_VARIANT_CLASS_NAMES;
}) {
  const { pending: isSubmitting } = useFormStatus();

  return (
    <button
      aria-busy={isSubmitting}
      className={`${BUTTON_CLASS_NAME} ${BUTTON_VARIANT_CLASS_NAMES[variant]}`}
      disabled={isSubmitting}
      type="submit"
    >
      {isSubmitting && <Spinner />}
      {children}
    </button>
  );
}
