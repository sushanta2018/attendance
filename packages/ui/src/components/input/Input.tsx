import { twMerge } from 'tailwind-merge';
import type { InputHTMLAttributes } from 'react';
export function Input({
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={twMerge(
        `min-w-0 rounded-sm border border-stroke bg-surface px-3 py-2.5 font-sans text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`,
      )}
      {...props}
    />
  );
}
