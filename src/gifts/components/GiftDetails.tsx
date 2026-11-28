'use client';

import type { Gift } from '@/gifts/types';
import { useTranslate } from '@/i18n/useTranslate';

export function GiftDetails({ gift }: { gift: Gift }) {
  const translate = useTranslate();

  return (
    <div className="flex min-w-0 flex-col gap-1">
      <GiftTitle title={gift.title} url={gift.url} />
      {gift.price && (
        <span className="text-sm text-zinc-500">
          {translate('Indicative price: {price}', { price: gift.price })}
        </span>
      )}
      {gift.note && (
        <p className="whitespace-pre-line text-sm text-zinc-600 dark:text-zinc-400">
          {gift.note}
        </p>
      )}
    </div>
  );
}

function GiftTitle({ title, url }: { title: string; url: string | null }) {
  if (!url) {
    return <span className="font-medium">{title}</span>;
  }
  return (
    <a
      className="font-medium text-red-700 underline break-words dark:text-red-400"
      href={url}
      rel="noopener noreferrer nofollow"
      target="_blank"
    >
      {title} ↗
    </a>
  );
}
