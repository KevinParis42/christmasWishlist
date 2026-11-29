'use client';

import { useTranslate } from '@/frontend/i18n/useTranslate';
import { TextField } from '@/frontend/TextField';
import { SelectField } from '@/frontend/wishlists/WishlistPageLoader/OwnerWishlist/GiftFormFields/SelectField';
import {
  DEFAULT_CURRENCY,
  MAXIMUM_GIFT_NOTE_LENGTH,
  MAXIMUM_GIFT_PRICE,
  MAXIMUM_GIFT_TITLE_LENGTH,
} from '@/shared/gifts/constants';
import type { Gift } from '@/shared/gifts/types';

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
