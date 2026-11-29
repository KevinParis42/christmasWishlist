import type { ComponentProps } from 'react';

export function SelectField({
  label,
  ...selectProps
}: { label: string } & ComponentProps<'select'>) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <select
        className="rounded-xl border border-line bg-surface px-3 py-2 font-normal"
        {...selectProps}
      />
    </label>
  );
}
