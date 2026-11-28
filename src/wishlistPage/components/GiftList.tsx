import type { ReactNode } from 'react';

export function GiftList({ children }: { children: ReactNode }) {
  return <ul className="flex flex-col gap-3">{children}</ul>;
}

export function GiftListItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start justify-between gap-4 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
      {children}
    </li>
  );
}
