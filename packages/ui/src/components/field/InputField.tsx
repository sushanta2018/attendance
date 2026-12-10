import type { InputHTMLAttributes } from 'react';
import { Input } from '../input/Input';
export function InputField({
  label,
  ...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-1.5 text-[13px] font-semibold text-ink">
      {label}
      <Input className="h-11 w-full font-normal text-muted" {...props} />
    </label>
  );
}
