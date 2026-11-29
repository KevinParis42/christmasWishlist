'use client';

import Image from 'next/image';

import type { Gift } from '@/gifts/types';
import { formatPrice } from '@/gifts/utils/formatPrice';
import { useLanguage } from '@/i18n/LanguageProvider';
import { useTranslate } from '@/i18n/useTranslate';

export function GiftDetails({
  gift,
  isBought = false,
}: {
  gift: Gift;
  isBought?: boolean;
}) {
  const translate = useTranslate();
  const language = useLanguage();

  return (
    <div className="flex min-w-0 flex-1 items-start gap-3 group-data-[view=grid]:flex-col group-data-[view=grid]:items-stretch">
      {(gift.imageUrl || isBought) && (
        <GiftThumbnail
          imageUrl={gift.imageUrl}
          isBought={isBought}
          title={gift.title}
        />
      )}
      <div
        className={`flex min-w-0 flex-1 flex-col gap-1 ${isBought ? 'opacity-60' : ''}`}
      >
        <GiftTitle title={gift.title} url={gift.url} />
        {gift.price !== null && (
          <span className="text-sm text-pine-muted">
            {translate('Indicative price: {price}', {
              price: formatPrice(gift.price, gift.currency, language),
            })}
          </span>
        )}
        {gift.note && (
          <p className="whitespace-pre-line break-words text-sm text-pine-muted">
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
    <div className="relative size-16 shrink-0 rounded-2xl bg-sand group-data-[view=grid]:h-40 group-data-[view=grid]:w-full">
      {imageUrl && (
        // Pictures are hotlinked from any shop: optimizing them would need every host listed in next.config.
        <Image
          alt={title}
          className={`size-full rounded-2xl bg-surface object-contain ${isBought ? 'opacity-50 grayscale' : ''}`}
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
      className="absolute -right-2 -top-2 rounded-full bg-surface p-1 text-base leading-none shadow"
      role="img"
    >
      🎁
    </span>
  );
}

function GiftTitle({ title, url }: { title: string; url: string | null }) {
  if (!url) {
    return (
      <span className="truncate font-serif font-bold" title={title}>
        {title}
      </span>
    );
  }
  return (
    <a
      className="flex min-w-0 font-serif font-bold hover:text-berry hover:underline"
      href={url}
      rel="noopener noreferrer nofollow"
      target="_blank"
      title={title}
    >
      <span className="truncate">{title}</span>
      <span aria-hidden className="shrink-0 whitespace-pre">
        {' ↗'}
      </span>
    </a>
  );
}
