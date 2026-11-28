'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

import { useTranslate } from '@/i18n/useTranslate';
import type { GiftListDisplay } from '@/wishlistPage/types';
import { useGiftListDisplay } from '@/wishlistPage/useGiftListDisplay';
import { getGiftListDisplayHref } from '@/wishlistPage/utils/getGiftListDisplayHref';

export function GiftListToolbar() {
  const translate = useTranslate();
  const display = useGiftListDisplay();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <ToolbarGroup label={translate('Layout')}>
        <DisplayLink display={{ ...display, view: 'list' }}>
          {translate('List')}
        </DisplayLink>
        <DisplayLink display={{ ...display, view: 'grid' }}>
          {translate('Grid')}
        </DisplayLink>
      </ToolbarGroup>
      <ToolbarGroup label={translate('Sort')}>
        <DisplayLink display={{ ...display, sort: 'oldest' }}>
          {translate('Oldest first')}
        </DisplayLink>
        <DisplayLink display={{ ...display, sort: 'newest' }}>
          {translate('Newest first')}
        </DisplayLink>
        <DisplayLink display={{ ...display, sort: 'price-ascending' }}>
          {translate('Price: low to high')}
        </DisplayLink>
        <DisplayLink display={{ ...display, sort: 'price-descending' }}>
          {translate('Price: high to low')}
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
      className="flex flex-wrap gap-1 rounded-lg border border-zinc-200 p-1 dark:border-zinc-800"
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
      className="rounded-md px-2 py-1 text-zinc-600 hover:bg-zinc-100 aria-[current=true]:bg-red-700 aria-[current=true]:text-white dark:text-zinc-300 dark:hover:bg-zinc-800"
      href={getGiftListDisplayHref(display)}
      replace
      scroll={false}
    >
      {children}
    </Link>
  );
}
