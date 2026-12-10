export type Status = 'Present' | 'Absent' | 'Late' | 'Leave';

export interface Student {
  id: number;
  name: string;
  roll: string;
  className: string;
  parent: string;
  phone: string;
  status: Status;
  note?: string;
  consent?: boolean;
}
