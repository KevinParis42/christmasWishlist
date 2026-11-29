import type { ReactNode } from 'react';

import type { GiftView } from '@/frontend/wishlists/WishlistPageLoader/types';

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
    <li className="flex min-w-0 items-start justify-between gap-4 rounded-3xl bg-surface p-4 shadow-sm group-data-[view=grid]:flex-col group-data-[view=grid]:items-stretch">
      {children}
    </li>
  );
}
