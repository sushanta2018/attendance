import type { ReactNode } from 'react';
const tones = {
  neutral: 'bg-canvas text-muted',
  success: 'bg-positive-soft text-positive',
  warning: 'bg-caution-soft text-caution',
  error: 'bg-negative-soft text-negative',
};
export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold [&_.icon]:text-sm ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
