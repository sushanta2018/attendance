import { useState } from 'react';
import { Badge, Button, Card } from '@attendly/ui';
import { attendanceStatuses } from '../attendance';
import type { Student } from '../students';
import { Heading, Metrics, InputField, SelectField } from '@attendly/ui';
import { Identity } from '../students';
import { badgeTone, AttendanceStatusIcon } from '../attendance';
import { mockReportTrend } from '../../mockData/trends';

export function Reports({ students }: { students: Student[] }) {
  const [period, setPeriod] = useState('Weekly');
  const [query, setQuery] = useState('');
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <Heading
        eyebrow="INSIGHTS  /  ATTENDANCE"
        title="Attendance reports"
        description="Track patterns by class, section or student."
      />
      <Card className="mb-5">
        <div
          className="mb-4 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Report period"
        >
          {['Daily', 'Weekly', 'Monthly'].map((p) => (
            <Button
              key={p}
              variant={p === period ? 'primary' : 'secondary'}
              onClick={() => setPeriod(p)}
              aria-pressed={p === period}
            >
              {p}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-3 max-sm:grid-cols-2">
          <InputField
            label="Date"
            type="date"
            defaultValue={new Date().toLocaleDateString('en-CA')}
          />
          <SelectField label="Class">
            <option>All classes</option>
          </SelectField>
          <SelectField label="Section">
            <option>All sections</option>
          </SelectField>
          <InputField
            label="Student"
            placeholder="All students"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </Card>
      <Metrics
        eyebrow="THIS PERIOD"
        items={attendanceStatuses.map((status) => ({
          label: status,
          value: students.filter((s) => s.status === status).length,
          detail: 'Current demo roster',
        }))}
      />
      <Card className="mb-5 [&_p]:text-xs [&_p]:text-muted">
        <h2>Attendance over time</h2>
        <p>Illustrative sample trend</p>
        <div className="h-[130px] border-b border-stroke">
          <div className="flex h-full items-end justify-around [&>div]:w-[8%] [&>div]:rounded-t-[6px] [&>div]:bg-brand-soft [&>div:last-child]:bg-brand">
            {mockReportTrend.map(({ label, value }) => (
              <div key={label} style={{ height: `${value}%` }} />
            ))}
          </div>
        </div>
        <div className="mt-2.5 flex justify-around text-xs text-muted">
          {mockReportTrend.map(({ label }) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </Card>
      <Card>
        <div className="mb-[22px] flex items-start justify-between gap-3 [&_p]:m-0 [&_p]:text-[13px] [&_p]:text-muted">
          <div>
            <h2>Detailed attendance</h2>
            <p>Current demo session · {filtered.length} records</p>
          </div>
        </div>
        <div className="overflow-x-auto [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_th]:bg-canvas [&_th]:p-3 [&_th]:text-[11px] [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-wide [&_th]:text-muted [&_td]:whitespace-nowrap [&_td]:border-b [&_td]:border-stroke [&_td]:px-3 [&_td]:py-[15px] [&_td_small]:mt-1 [&_td_small]:block [&_td_small]:text-xs [&_td_small]:text-muted">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Status</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>
                    <Identity student={s} />
                  </td>
                  <td>{s.className}</td>
                  <td>
                    <Badge tone={badgeTone(s.status)}>
                      <AttendanceStatusIcon status={s.status} />
                      {s.status}
                    </Badge>
                  </td>
                  <td>{s.note || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
