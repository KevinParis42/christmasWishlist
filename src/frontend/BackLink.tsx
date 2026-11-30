import Link from 'next/link';
import type { ReactNode } from 'react';

export function BackLink({
  children,
  href,
}: {
  children: ReactNode;
  href: string;
}) {
  return (
    <Link
      className="self-start text-sm font-medium text-pine-muted hover:text-berry"
      href={href}
    >
      <span aria-hidden="true">← </span>
      {children}
    </Link>
  );
}
