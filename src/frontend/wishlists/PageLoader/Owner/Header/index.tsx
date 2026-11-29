'use client';

import { useState } from 'react';

import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { Button } from '@/frontend/wishlists/PageLoader/Button';
import { RenameForm } from '@/frontend/wishlists/PageLoader/Owner/Header/RenameForm';
import { ShareLinkButton } from '@/frontend/wishlists/PageLoader/Owner/Header/ShareLinkButton';
import { Title } from '@/frontend/wishlists/PageLoader/Title';
import type { Wishlist } from '@/shared/wishlists/types';

export function Header({ wishlist }: { wishlist: Wishlist }) {
  const translate = useTranslate();
  const [isRenaming, setIsRenaming] = useState(false);

  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      {isRenaming ? (
        <RenameForm onClose={() => setIsRenaming(false)} wishlist={wishlist} />
      ) : (
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-3">
            <Title>{wishlist.title}</Title>
            <Button onClick={() => setIsRenaming(true)}>
              {translate('Rename')}
            </Button>
          </div>
          <p className="text-sm text-pine-muted">
            {translate(
              'Your list. What your loved ones buy stays a surprise 🤫'
            )}
          </p>
        </div>
      )}
      <ShareLinkButton />
    </header>
  );
}
