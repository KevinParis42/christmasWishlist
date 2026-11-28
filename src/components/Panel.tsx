import { type ReactNode, useId } from 'react';

export function Panel({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="flex flex-col gap-3 rounded-3xl bg-sand p-5"
    >
      <h2 className="font-serif text-lg font-bold" id={titleId}>
        {title}
      </h2>
      {children}
    </section>
  );
}
