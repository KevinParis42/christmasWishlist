'use client';

import { useActionState } from 'react';

import { Panel } from '@/frontend/components/Panel';
import { SubmitButton } from '@/frontend/components/SubmitButton';
import { TextField } from '@/frontend/components/TextField';
import { useGifts } from '@/frontend/gifts/GiftsProvider';
import { useTranslate } from '@/frontend/i18n/useTranslate';

export function ImportAmazonWishlistForm() {
  const translate = useTranslate();
  const { importAmazonWishlist } = useGifts();
  const [{ completedGiftCount, errorKey, importedGiftCount }, submitImport] =
    useActionState(importAmazonWishlist, {
      completedGiftCount: null,
      errorKey: null,
      importedGiftCount: null,
    });

  return (
    <Panel title={translate('Import from Amazon')}>
      <p className="text-sm text-pine-muted">
        {translate(
          'Paste the share link of a public Amazon wishlist. Gifts already in your list are skipped.'
        )}
      </p>
      <form action={submitImport} className="flex flex-col gap-3">
        <TextField
          label={translate('Amazon wishlist link')}
          name="url"
          placeholder="https://www.amazon.fr/hz/wishlist/ls/…"
          required
          type="text"
        />
        {errorKey && (
          <p className="text-sm text-berry" role="alert">
            {translate(errorKey)}
          </p>
        )}
        {importedGiftCount !== null && (
          <p className="text-sm text-holly" role="status">
            {translate('Gifts imported: {count}', {
              count: importedGiftCount,
            })}
          </p>
        )}
        {completedGiftCount !== null && completedGiftCount > 0 && (
          <p className="text-sm text-holly" role="status">
            {translate(
              'Existing gifts completed with a price or picture: {count}',
              { count: completedGiftCount }
            )}
          </p>
        )}
        <SubmitButton variant="secondary">{translate('Import')}</SubmitButton>
      </form>
    </Panel>
  );
}
