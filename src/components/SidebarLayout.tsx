import type { ReactNode } from 'react';

export function SidebarLayout({
  children,
  sidebar,
}: {
  children: ReactNode;
  sidebar: ReactNode;
}) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col gap-8">{children}</div>
      <aside className="flex flex-col gap-6 lg:sticky lg:top-6 lg:order-first">
        {sidebar}
      </aside>
    </div>
  );
}
