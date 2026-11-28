import type { ComponentProps } from 'react';

export function TextField({
  label,
  ...inputProps
}: { label: string } & ComponentProps<'input'>) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input
        className="rounded-lg border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700 dark:bg-zinc-900"
        {...inputProps}
      />
    </label>
  );
}
