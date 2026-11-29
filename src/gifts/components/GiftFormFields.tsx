'use client';

import { SelectField } from '@/components/SelectField';
import { TextField } from '@/components/TextField';
import {
  DEFAULT_CURRENCY,
  MAXIMUM_GIFT_NOTE_LENGTH,
  MAXIMUM_GIFT_PRICE,
  MAXIMUM_GIFT_TITLE_LENGTH,
} from '@/gifts/constants';
import type { Gift } from '@/gifts/types';
import { useTranslate } from '@/i18n/useTranslate';

export function GiftFormFields({ gift }: { gift?: Gift }) {
  const translate = useTranslate();

  return (
    <>
      <TextField
        defaultValue={gift?.title}
        label={translate('Gift')}
        maxLength={MAXIMUM_GIFT_TITLE_LENGTH}
        name="title"
        required
      />
      <TextField
        defaultValue={gift?.url ?? undefined}
        label={translate('Link (optional)')}
        name="url"
        placeholder="https://…"
        type="text"
      />
      <TextField
        defaultValue={gift?.price ?? undefined}
        label={translate('Indicative price (optional)')}
        max={MAXIMUM_GIFT_PRICE}
        min={0}
        name="price"
        placeholder="25"
        step={0.01}
        type="number"
      />
      <SelectField
        defaultValue={gift?.currency ?? DEFAULT_CURRENCY}
        label={translate('Currency')}
        name="currency"
      >
        <option value="EUR">€ EUR</option>
        <option value="USD">$ USD</option>
        <option value="GBP">£ GBP</option>
        <option value="CHF">CHF</option>
      </SelectField>
      <TextField
        defaultValue={gift?.note ?? undefined}
        label={translate('Details (optional)')}
        maxLength={MAXIMUM_GIFT_NOTE_LENGTH}
        name="note"
        placeholder={translate('Size M, blue…')}
      />
      <TextField
        defaultValue={gift?.imageUrl ?? undefined}
        label={translate('Picture link (optional)')}
        name="imageUrl"
        placeholder="https://…"
        type="text"
      />
    </>
  );
}
