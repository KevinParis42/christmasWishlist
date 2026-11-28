import type { ReactNode } from 'react';

export function Panel({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <section className="flex flex-col gap-3 rounded-3xl bg-sand p-5">
      <h2 className="font-serif text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}
