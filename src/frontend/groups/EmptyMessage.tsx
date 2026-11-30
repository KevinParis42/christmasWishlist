import type { ReactNode } from 'react';

export function EmptyMessage({ children }: { children: ReactNode }) {
  return <p className="text-sm text-pine-muted">{children}</p>;
}
