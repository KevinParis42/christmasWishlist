import type { ReactNode } from 'react';

export function AuthCard({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <section className="mx-auto flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
      <h1 className="text-xl font-semibold">{title}</h1>
      {children}
    </section>
  );
}
