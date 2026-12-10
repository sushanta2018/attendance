import type { HTMLAttributes } from 'react';
import { iconCodepoints } from './generated/codepoints';
import './generated/icons.css';

export const iconNames = Object.keys(iconCodepoints) as IconName[];
export type IconName = keyof typeof iconCodepoints;

type IconProps = Omit<
  HTMLAttributes<HTMLSpanElement>,
  'children' | 'aria-label'
> & {
  name: IconName;
  /** Supply a label only when the icon conveys meaning without adjacent text. */
  label?: string;
};

export function Icon({ name, label, className = '', ...props }: IconProps) {
  return (
    <span
      {...props}
      className={`icon icon-${name} ${className}`.trim()}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
