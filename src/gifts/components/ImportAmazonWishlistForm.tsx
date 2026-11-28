'use client';

import { useActionState } from 'react';

import { Panel } from '@/components/Panel';
import { SubmitButton } from '@/components/SubmitButton';
import { TextField } from '@/components/TextField';
import { useGifts } from '@/gifts/GiftsProvider';
import { useTranslate } from '@/i18n/useTranslate';

export function ImportAmazonWishlistForm() {
  const translate = useTranslate();
  const { importAmazonWishlist } = useGifts();
  const [{ errorKey, importedGiftCount }, submitImport] = useActionState(
    importAmazonWishlist,
    { errorKey: null, importedGiftCount: null }
  );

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
        <SubmitButton variant="secondary">{translate('Import')}</SubmitButton>
      </form>
    </Panel>
  );
}
