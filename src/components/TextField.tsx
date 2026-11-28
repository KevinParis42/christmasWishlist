import type { ComponentProps } from 'react';

export function TextField({
  label,
  ...inputProps
}: { label: string } & ComponentProps<'input'>) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input
        className="rounded-xl border border-line bg-surface px-3 py-2 font-normal"
        {...inputProps}
      />
    </label>
  );
}
