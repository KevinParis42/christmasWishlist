'use client';

import { SubmitButton } from '@/components/SubmitButton';
import { TextField } from '@/components/TextField';
import { useGifts } from '@/gifts/GiftsProvider';
import { useTranslate } from '@/i18n/useTranslate';

export function AddGiftForm() {
  const translate = useTranslate();
  const { addGift } = useGifts();

  return (
    <section className="flex flex-col gap-3 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
      <h2 className="font-semibold">{translate('Add a gift')}</h2>
      <form action={addGift} className="grid gap-3 sm:grid-cols-2">
        <TextField
          label={translate('Gift')}
          maxLength={200}
          name="title"
          required
        />
        <TextField
          label={translate('Link (optional)')}
          name="url"
          placeholder="https://…"
          type="text"
        />
        <TextField
          label={translate('Indicative price (optional)')}
          maxLength={30}
          name="price"
          placeholder={translate('€25')}
        />
        <TextField
          label={translate('Details (optional)')}
          maxLength={500}
          name="note"
          placeholder={translate('Size M, blue…')}
        />
        <div className="sm:col-span-2">
          <SubmitButton>{translate('Add')}</SubmitButton>
        </div>
      </form>
    </section>
  );
}
