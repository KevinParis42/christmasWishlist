'use client';

import Link from 'next/link';

import { useWishlistGifts } from '@/frontend/gifts/GiftsProvider';
import { useLocalizedPath } from '@/frontend/i18n/useLocalizedPath';
import { useTranslate } from '@/frontend/i18n/useTranslate';
import { useUserDisplayName } from '@/frontend/users/UsersProvider';
import type { Wishlist } from '@/shared/wishlists/types';

export function WishlistCard({ wishlist }: { wishlist: Wishlist }) {
  const translate = useTranslate();
  const localizePath = useLocalizedPath();
  const ownerName =
    useUserDisplayName(wishlist.ownerId) ?? translate('Someone');
  const giftCount = useWishlistGifts(wishlist.id).length;

  return (
    <li>
      <Link
        className="flex flex-col gap-1 rounded-3xl bg-surface p-5 shadow-sm ring-berry hover:ring-2"
        href={localizePath(`/wishlists/${wishlist.id}`)}
      >
        <span className="font-serif text-lg font-bold">{wishlist.title}</span>
        <span className="text-sm text-pine-muted">
          {giftCount > 1
            ? translate('{ownerName} · {giftCount} gifts', {
                giftCount,
                ownerName,
              })
            : translate('{ownerName} · {giftCount} gift', {
                giftCount,
                ownerName,
              })}
        </span>
      </Link>
    </li>
  );
}
