'use client';

import { useState } from 'react';

import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';

export function ShareLinkButton() {
  const translate = useTranslate();
  const [isCopied, setIsCopied] = useState(false);

  return (
    <button
      className="rounded-full border border-pine bg-surface px-4 py-2 text-sm font-medium hover:bg-pine hover:text-white"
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
