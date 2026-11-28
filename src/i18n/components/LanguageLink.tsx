import type { ReactNode } from 'react';

export function LanguageLink({
  children,
  href,
  isCurrent,
  label,
}: {
  children: ReactNode;
  href: string;
  isCurrent: boolean;
  label: string;
}) {
  return (
    <a
      aria-current={isCurrent ? 'page' : undefined}
      aria-label={label}
      className="rounded p-1 opacity-50 hover:opacity-100 aria-[current=page]:opacity-100 aria-[current=page]:ring-2 aria-[current=page]:ring-amber-400"
      href={href}
    >
      {children}
    </a>
  );
}
