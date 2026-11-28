'use client';

import { Panel } from '@/components/Panel';
import { SubmitButton } from '@/components/SubmitButton';
import { TextField } from '@/components/TextField';
import {
  MAXIMUM_GIFT_NOTE_LENGTH,
  MAXIMUM_GIFT_PRICE_LENGTH,
  MAXIMUM_GIFT_TITLE_LENGTH,
} from '@/gifts/constants';
import { useGifts } from '@/gifts/GiftsProvider';
import { useTranslate } from '@/i18n/useTranslate';

export function AddGiftForm() {
  const translate = useTranslate();
  const { addGift } = useGifts();

  return (
    <Panel title={translate('Add a gift')}>
      <form
        action={addGift}
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
      >
        <TextField
          label={translate('Gift')}
          maxLength={MAXIMUM_GIFT_TITLE_LENGTH}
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
          maxLength={MAXIMUM_GIFT_PRICE_LENGTH}
          name="price"
          placeholder={translate('€25')}
        />
        <TextField
          label={translate('Details (optional)')}
          maxLength={MAXIMUM_GIFT_NOTE_LENGTH}
          name="note"
          placeholder={translate('Size M, blue…')}
        />
        <TextField
          label={translate('Picture link (optional)')}
          name="imageUrl"
          placeholder="https://…"
          type="text"
        />
        <div className="sm:col-span-2 lg:col-span-1">
          <SubmitButton>{translate('Add')}</SubmitButton>
        </div>
      </form>
    </Panel>
  );
}
