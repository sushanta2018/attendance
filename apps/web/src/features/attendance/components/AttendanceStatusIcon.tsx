import { Icon } from '@attendly/icons';
import type { IconName } from '@attendly/icons';
import type { Status } from '../types';

const statusIcons: Record<Status, IconName> = {
  Present: 'check',
  Absent: 'x',
  Late: 'clock',
  Leave: 'leave',
};

/** The status text supplies the accessible name. */
export function AttendanceStatusIcon({ status }: { status: Status }) {
  return <Icon name={statusIcons[status]} />;
}
