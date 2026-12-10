import { twMerge } from 'tailwind-merge';
import type { ButtonHTMLAttributes } from 'react';

const variants = {
  primary: 'bg-brand text-on-brand hover:bg-brand-hover',
  secondary: 'border border-stroke bg-surface text-ink',
  ghost: 'bg-transparent text-muted',
};

export function Button({
  className = '',
  variant = 'primary',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
}) {
  return (
    <button
      className={twMerge(
        `inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 font-sans text-sm font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`,
      )}
      {...props}
    />
  );
}
