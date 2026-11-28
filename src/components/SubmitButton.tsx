'use client';

import type { ReactNode } from 'react';
import { useFormStatus } from 'react-dom';

import { Spinner } from '@/components/Spinner';

const VARIANT_CLASS_NAMES = {
  danger: 'border border-berry text-berry hover:bg-berry hover:text-white',
  primary: 'bg-berry text-white hover:bg-berry-dark',
  secondary: 'border border-pine bg-surface hover:bg-pine hover:text-white',
};

export function SubmitButton({
  children,
  variant = 'primary',
}: {
  children: ReactNode;
  variant?: keyof typeof VARIANT_CLASS_NAMES;
}) {
  const { pending: isSubmitting } = useFormStatus();

  return (
    <button
      aria-busy={isSubmitting}
      className={`flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium disabled:opacity-60 ${VARIANT_CLASS_NAMES[variant]}`}
      disabled={isSubmitting}
      type="submit"
    >
      {isSubmitting && <Spinner />}
      {children}
    </button>
  );
}
