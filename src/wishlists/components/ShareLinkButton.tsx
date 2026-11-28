'use client';

import { useState } from 'react';

import { useTranslate } from '@/i18n/useTranslate';

export function ShareLinkButton() {
  const translate = useTranslate();
  const [isCopied, setIsCopied] = useState(false);

  return (
    <button
      className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
      onClick={async () => {
        await navigator.clipboard.writeText(window.location.href);
        setIsCopied(true);
      }}
      type="button"
    >
      {isCopied ? translate('Link copied ✓') : translate('Copy share link')}
    </button>
  );
}
