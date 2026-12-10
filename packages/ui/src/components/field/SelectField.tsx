import type { ReactNode } from 'react';
export function SelectField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="grid gap-1.5 text-[13px] font-semibold text-ink">
      {label}
      <select className="h-11 w-full min-w-0 rounded-sm border border-stroke bg-surface px-3 font-sans font-normal text-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand">
        {children}
      </select>
    </label>
  );
}
