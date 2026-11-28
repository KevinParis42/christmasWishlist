import type { ReactNode } from 'react';

import type { GiftView } from '@/wishlistPage/types';

export function GiftList({
  children,
  view,
}: {
  children: ReactNode;
  view: GiftView;
}) {
  return (
    <ul
      className="group flex flex-col gap-3 data-[view=grid]:grid data-[view=grid]:grid-cols-2 sm:data-[view=grid]:grid-cols-3"
      data-view={view}
    >
      {children}
    </ul>
  );
}

export function GiftListItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start justify-between gap-4 rounded-xl border border-zinc-200 p-4 group-data-[view=grid]:flex-col group-data-[view=grid]:items-stretch dark:border-zinc-800">
      {children}
    </li>
  );
}
