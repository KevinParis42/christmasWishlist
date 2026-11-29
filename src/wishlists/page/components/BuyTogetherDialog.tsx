'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { Button } from '@/components/Button';
import { SubmitButton } from '@/components/SubmitButton';
import { TextField } from '@/components/TextField';
import type { Gift } from '@/gifts/types';
import { useLanguage } from '@/i18n/LanguageProvider';
import { useTranslate } from '@/i18n/useTranslate';
import {
  MAXIMUM_GROUP_BUYER_COUNT,
  MINIMUM_GROUP_BUYER_COUNT,
} from '@/purchases/constants';
import { usePurchases } from '@/purchases/PurchasesProvider';
import { formatPriceShareOrNull } from '@/wishlists/page/utils/formatPriceShareOrNull';

export function BuyTogetherDialog({
  gift,
  onClose,
}: {
  gift: Gift;
  onClose: () => void;
}) {
  const translate = useTranslate();
  const language = useLanguage();
  const { proposeGroupPurchase } = usePurchases();
  const titleId = useId();
  const buyerCountInput = useRef<HTMLInputElement>(null);
  const [requiredBuyerCount, setRequiredBuyerCount] = useState(
    MINIMUM_GROUP_BUYER_COUNT
  );
  const share = formatPriceShareOrNull(
    gift.price,
    gift.currency,
    requiredBuyerCount,
    language
  );

  useEffect(() => {
    buyerCountInput.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-pine/40 p-4">
      <dialog
        aria-labelledby={titleId}
        className="relative flex w-full max-w-sm flex-col gap-4 rounded-3xl bg-surface p-6 text-pine shadow-lg"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            onClose();
          }
        }}
        open
      >
        <h2 className="font-serif text-xl font-bold" id={titleId}>
          {translate('Buy together')}
        </h2>
        <p className="truncate text-sm text-pine-muted">{gift.title}</p>
        <form
          action={async (formData) => {
            await proposeGroupPurchase(gift.id, formData);
            onClose();
          }}
          className="flex flex-col gap-3"
        >
          <TextField
            label={translate('Number of people, including you')}
            max={MAXIMUM_GROUP_BUYER_COUNT}
            min={MINIMUM_GROUP_BUYER_COUNT}
            name="requiredBuyerCount"
            onChange={(event) =>
              setRequiredBuyerCount(Number(event.target.value))
            }
            ref={buyerCountInput}
            required
            type="number"
            value={requiredBuyerCount || ''}
          />
          {share && (
            <p className="text-sm">
              {translate('About {share} per person', { share })}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <SubmitButton>{translate('Propose')}</SubmitButton>
            <Button onClick={onClose}>{translate('Cancel')}</Button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
