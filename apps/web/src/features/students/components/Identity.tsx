import type { Student } from '../types';

export function Identity({ student }: { student: Student }) {
  return (
    <div className="flex items-center gap-2.5 [&_strong]:block [&_strong]:text-[13px] [&_small]:mt-0.5 [&_small]:block [&_small]:text-xs [&_small]:text-muted">
      <span
        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-[10px] font-bold text-brand"
        aria-hidden="true"
      >
        {student.name
          .split(' ')
          .map((x) => x[0])
          .join('')}
      </span>
      <span>
        <strong>{student.name}</strong>
        <small>
          Roll {student.roll}
          <span className="hidden max-sm:inline"> · {student.phone}</span>
        </small>
      </span>
    </div>
  );
}
