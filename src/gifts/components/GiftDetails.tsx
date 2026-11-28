'use client';

import Image from 'next/image';

import type { Gift } from '@/gifts/types';
import { useTranslate } from '@/i18n/useTranslate';

export function GiftDetails({
  gift,
  isBought = false,
}: {
  gift: Gift;
  isBought?: boolean;
}) {
  const translate = useTranslate();

  return (
    <div className="flex min-w-0 items-start gap-3 group-data-[view=grid]:flex-col">
      {(gift.imageUrl || isBought) && (
        <GiftThumbnail
          imageUrl={gift.imageUrl}
          isBought={isBought}
          title={gift.title}
        />
      )}
      <div
        className={`flex min-w-0 flex-col gap-1 ${isBought ? 'opacity-60' : ''}`}
      >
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
    </div>
  );
}

function GiftThumbnail({
  imageUrl,
  isBought,
  title,
}: {
  imageUrl: string | null;
  isBought: boolean;
  title: string;
}) {
  return (
    <div className="relative size-16 shrink-0 rounded-lg bg-zinc-100 group-data-[view=grid]:h-40 group-data-[view=grid]:w-full dark:bg-zinc-800">
      {imageUrl && (
        // Pictures are hotlinked from any shop: optimizing them would need every host listed in next.config.
        <Image
          alt={title}
          className={`size-full rounded-lg bg-white object-contain ${isBought ? 'opacity-50 grayscale' : ''}`}
          height={64}
          referrerPolicy="no-referrer"
          src={imageUrl}
          unoptimized
          width={64}
        />
      )}
      {isBought && <BoughtGiftBadge />}
    </div>
  );
}

function BoughtGiftBadge() {
  const translate = useTranslate();

  return (
    <span
      aria-label={translate('Already bought')}
      className="absolute -right-2 -top-2 rounded-full bg-white p-1 text-base leading-none shadow dark:bg-zinc-900"
      role="img"
    >
      🎁
    </span>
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
