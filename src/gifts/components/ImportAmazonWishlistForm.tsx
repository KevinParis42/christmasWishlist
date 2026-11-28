'use client';

import { useActionState } from 'react';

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
    <section className="flex flex-col gap-3 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
      <h2 className="font-semibold">{translate('Import from Amazon')}</h2>
      <p className="text-sm text-zinc-500">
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
          <p className="text-sm text-red-600" role="alert">
            {translate(errorKey)}
          </p>
        )}
        {importedGiftCount !== null && (
          <p
            className="text-sm text-green-700 dark:text-green-400"
            role="status"
          >
            {translate('Gifts imported: {count}', {
              count: importedGiftCount,
            })}
          </p>
        )}
        <SubmitButton variant="secondary">{translate('Import')}</SubmitButton>
      </form>
    </section>
  );
}
