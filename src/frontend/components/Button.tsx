import type { ReactNode } from 'react';

import {
  BUTTON_CLASS_NAME,
  BUTTON_VARIANT_CLASS_NAMES,
} from '@/frontend/components/constants';

export function Button({
  children,
  onClick,
  variant = 'secondary',
}: {
  children: ReactNode;
  onClick: () => void;
  variant?: keyof typeof BUTTON_VARIANT_CLASS_NAMES;
}) {
  return (
    <button
      className={`${BUTTON_CLASS_NAME} ${BUTTON_VARIANT_CLASS_NAMES[variant]}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
