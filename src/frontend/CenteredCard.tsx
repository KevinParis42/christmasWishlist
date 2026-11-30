import type { ReactNode } from 'react';

export function CenteredCard({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <section className="mx-auto flex w-full max-w-sm flex-col gap-4 rounded-3xl bg-surface p-6 shadow-sm">
      <h1 className="font-serif text-2xl font-bold">{title}</h1>
      {children}
    </section>
  );
}
