import type { ReactNode } from 'react';
export function Heading({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="my-6 flex items-center justify-between gap-5 max-sm:flex-col max-sm:items-start">
      <div>
        <div className="mb-2.5 text-[10px] font-bold tracking-[0.12em] text-brand">
          {eyebrow}
        </div>
        <h1 className="mb-2 text-[30px] font-bold tracking-tight max-sm:text-[25px]">
          {title}
        </h1>
        <p className="text-muted">{description}</p>
      </div>
      {actions && (
        <div className="flex items-center gap-2 max-sm:hidden">{actions}</div>
      )}
    </div>
  );
}
