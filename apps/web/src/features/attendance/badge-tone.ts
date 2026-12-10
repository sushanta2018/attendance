import type { Status } from './types';

export const badgeTone = (status: Status) =>
  status === 'Present'
    ? 'success'
    : status === 'Absent'
      ? 'error'
      : status === 'Late'
        ? 'warning'
        : 'neutral';
