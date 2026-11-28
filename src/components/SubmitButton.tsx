'use client';

import type { ReactNode } from 'react';
import { useFormStatus } from 'react-dom';

import { Spinner } from '@/components/Spinner';

const VARIANT_CLASS_NAMES = {
  danger:
    'border border-red-300 text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950',
  primary: 'bg-red-700 text-white hover:bg-red-800',
  secondary:
    'border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800',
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
      className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium disabled:opacity-60 ${VARIANT_CLASS_NAMES[variant]}`}
      disabled={isSubmitting}
      type="submit"
    >
      {isSubmitting && <Spinner />}
      {children}
    </button>
  );
}
