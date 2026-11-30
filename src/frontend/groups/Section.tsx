import type { ReactNode } from 'react';

export function Section({
  children,
  headingId,
  title,
}: {
  children: ReactNode;
  headingId: string;
  title: string;
}) {
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <h2 className="font-serif text-2xl font-bold" id={headingId}>
        {title}
      </h2>
      {children}
    </section>
  );
}
