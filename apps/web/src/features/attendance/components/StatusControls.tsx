import { attendanceStatuses } from '../types';
import { AttendanceStatusIcon } from './AttendanceStatusIcon';
import type { Status } from '../types';
import type { Student } from '../../students';

const statusStyles: Record<Status, string> = {
  Present: 'bg-positive-soft text-positive',
  Absent: 'bg-negative-soft text-negative',
  Late: 'bg-caution-soft text-caution',
  Leave: 'bg-leave-soft text-leave',
};

export function StatusControls({
  student,
  onChange,
}: {
  student: Student;
  onChange: (s: Status) => void;
}) {
  return (
    <div
      className="flex flex-wrap gap-1"
      role="group"
      aria-label={`Attendance for ${student.name}`}
    >
      {attendanceStatuses.map((status) => (
        <button
          type="button"
          key={status}
          className={`inline-flex items-center justify-center gap-1 rounded-sm border border-transparent px-2 py-1 text-xs max-sm:flex-1 max-[360px]:basis-[calc(50%-4px)] [&_.icon]:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${statusStyles[status]} ${student.status === status ? 'outline-2 outline-brand' : ''}`}
          aria-pressed={student.status === status}
          onClick={() => onChange(status)}
        >
          <AttendanceStatusIcon status={status} />
          {status}
        </button>
      ))}
    </div>
  );
}
