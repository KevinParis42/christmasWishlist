'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

import { useTranslate } from '@/frontend/i18n/useTranslate';
import type { GiftListDisplay } from '@/frontend/wishlists/WishlistPageLoader/types';
import { useGiftListDisplay } from '@/frontend/wishlists/WishlistPageLoader/useGiftListDisplay';
import { getGiftListDisplayHref } from '@/frontend/wishlists/WishlistPageLoader/utils/getGiftListDisplayHref';

export function GiftListToolbar() {
  const translate = useTranslate();
  const display = useGiftListDisplay();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <ToolbarGroup label={translate('Layout')}>
        <DisplayLink display={{ ...display, view: 'grid' }}>
          {translate('Grid')}
        </DisplayLink>
        <DisplayLink display={{ ...display, view: 'list' }}>
          {translate('List')}
        </DisplayLink>
      </ToolbarGroup>
      <ToolbarGroup label={translate('Sort')}>
        <DisplayLink display={{ ...display, sort: 'price-ascending' }}>
          {translate('Price: low to high')}
        </DisplayLink>
        <DisplayLink display={{ ...display, sort: 'price-descending' }}>
          {translate('Price: high to low')}
        </DisplayLink>
        <DisplayLink display={{ ...display, sort: 'oldest' }}>
          {translate('Oldest first')}
        </DisplayLink>
        <DisplayLink display={{ ...display, sort: 'newest' }}>
          {translate('Newest first')}
        </DisplayLink>
      </ToolbarGroup>
    </div>
  );
}

function ToolbarGroup({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <nav
      aria-label={label}
      className="flex flex-wrap gap-1 rounded-full bg-sand p-1"
    >
      {children}
    </nav>
  );
}

function DisplayLink({
  children,
  display,
}: {
  children: ReactNode;
  display: GiftListDisplay;
}) {
  const currentDisplay = useGiftListDisplay();
  const isCurrent =
    display.sort === currentDisplay.sort &&
    display.view === currentDisplay.view;

  return (
    <Link
      aria-current={isCurrent ? 'true' : undefined}
      className="rounded-full px-3 py-1 text-pine-muted hover:bg-surface aria-[current=true]:bg-pine aria-[current=true]:text-white"
      href={getGiftListDisplayHref(display)}
      replace
      scroll={false}
    >
      {children}
    </Link>
  );
}
