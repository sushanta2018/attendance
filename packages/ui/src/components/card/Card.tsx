import { twMerge } from 'tailwind-merge';
import type { ReactNode } from 'react';
export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={twMerge(
        `rounded-lg border border-stroke bg-surface p-6 shadow-card max-sm:p-[18px] ${className}`,
      )}
    >
      {children}
    </section>
  );
}
