import { useNavigate } from 'react-router-dom';
import { Badge, Button, Card } from '@attendly/ui';
import { Icon } from '@attendly/icons';
import { AttendanceStatusIcon } from '../attendance';
import type { Status } from '../attendance';
import type { Student } from '../students';
import { mockDashboardTrend } from '../../mockData/trends';

const tone = (s: Status) =>
  s === 'Present' ? 'success' : s === 'Absent' ? 'error' : 'warning';

export function DashboardPage({ students }: { students: Student[] }) {
  const navigate = useNavigate();
  const counts = (status: Status) =>
    students.filter((s) => s.status === status).length;
  return (
    <>
      <div className="my-6 flex items-center justify-between gap-5 max-sm:flex-col max-sm:items-start [&_h1]:mb-2 [&_h1]:text-[30px] [&_h1]:font-bold [&_h1]:tracking-tight [&_p]:text-muted">
        <div>
          <div className="mb-2.5 text-[10px] font-bold tracking-[.12em] text-brand">
            SCHOOL OVERVIEW
          </div>
          <h1>Good morning, Admin</h1>
          <p>Here’s what’s happening at your school today.</p>
        </div>
        <Button onClick={() => navigate('/attendance')}>
          <Icon name="list" /> Mark attendance
        </Button>
      </div>
      <div className="mb-4 hidden gap-2.5 rounded-lg bg-navy p-4 text-white max-sm:grid [&_small]:text-[11px] [&_small]:text-[var(--color-primary-highlight)] [&_span]:text-xs">
        <small>DAILY REGISTER</small>
        <strong>Ready to take roll?</strong>
        <span>Record your class attendance</span>
        <Button onClick={() => navigate('/attendance')}>
          <Icon name="list" /> Mark attendance
        </Button>
      </div>
      <div className="mb-[22px] grid grid-cols-4 gap-[18px] max-lg:grid-cols-2 max-sm:gap-2.5 [&_strong]:text-xs">
        {[
          [
            'Total students',
            String(students.length),
            'In this sample class',
            'blue',
          ],
          ['Present', String(counts('Present')), 'Students present', 'green'],
          ['Absent', String(counts('Absent')), 'Students absent', 'red'],
          ['Late', String(counts('Late')), 'Students arriving late', 'yellow'],
        ].map(([title, value, caption]) => (
          <Card key={title}>
            <div className="text-[13px] text-muted">{title.toUpperCase()}</div>
            <div className="my-3 text-[28px] font-bold">{value}</div>
            <strong>{title}</strong>
            <div className="mt-2 text-xs text-muted">{caption}</div>
          </Card>
        ))}
      </div>
      <div className="mb-[22px] grid grid-cols-[2fr_1fr] gap-5 max-lg:grid-cols-1">
        <Card>
          <div className="mb-[22px] flex items-start justify-between gap-3 [&_p]:m-0 [&_p]:text-[13px] [&_p]:text-muted">
            <div>
              <h2>Attendance overview</h2>
              <p>A snapshot of the sample class</p>
            </div>
            <Badge>Today</Badge>
          </div>
          <div className="flex h-[200px] gap-5">
            <div className="flex flex-col justify-between pb-[23px] text-[11px] text-muted">
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>
            <div className="flex flex-1 justify-around border-b border-stroke">
              {mockDashboardTrend.map(({ label, value }) => (
                <div
                  className="flex w-[14%] flex-col items-center justify-end gap-2 text-[11px] text-muted"
                  key={label}
                >
                  <div className="flex h-full w-9 items-end">
                    <div
                      className="w-full rounded-t-[6px] bg-brand opacity-80"
                      style={{ height: `${value}%` }}
                    />
                  </div>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-right text-[11px] text-muted">
            Illustrative trend data
          </p>
        </Card>
        <Card>
          <div className="mb-[22px] flex items-start justify-between gap-3 [&_p]:m-0 [&_p]:text-[13px] [&_p]:text-muted">
            <div>
              <h2>Quick actions</h2>
              <p>Make the most of your day</p>
            </div>
          </div>
          <div className="grid gap-2 [&_button]:flex [&_button]:items-center [&_button]:gap-3 [&_button]:rounded-md [&_button]:border [&_button]:border-stroke [&_button]:bg-surface [&_button]:p-3.5 [&_button]:text-left [&_small]:mt-1 [&_small]:block [&_small]:text-xs [&_small]:text-muted">
            <button onClick={() => navigate('/attendance')}>
              <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-brand-soft text-xl text-brand">
                <Icon name="list" />
              </span>
              <span>
                <strong>Take attendance</strong>
                <small>Record today’s attendance</small>
              </span>
            </button>
            <button onClick={() => navigate('/reports')}>
              <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-brand-soft text-xl text-brand">
                <Icon name="chart" />
              </span>
              <span>
                <strong>View reports</strong>
                <small>Explore attendance insights</small>
              </span>
            </button>
            <button onClick={() => navigate('/messages')}>
              <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-brand-soft text-xl text-brand">
                <Icon name="chat" />
              </span>
              <span>
                <strong>Parent messages</strong>
                <small>Review communication</small>
              </span>
            </button>
          </div>
        </Card>
      </div>
      <Card>
        <div className="mb-[22px] flex items-start justify-between gap-3 [&_p]:m-0 [&_p]:text-[13px] [&_p]:text-muted">
          <div>
            <h2>Today’s attendance</h2>
            <p>Recent activity from your sample class</p>
          </div>
          <Button variant="secondary" onClick={() => navigate('/attendance')}>
            View attendance
          </Button>
        </div>
        <StudentTable students={students} />
      </Card>
    </>
  );
}

function StudentTable({ students }: { students: Student[] }) {
  return (
    <div className="overflow-x-auto [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_th]:bg-canvas [&_th]:p-3 [&_th]:text-[11px] [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-wide [&_th]:text-muted [&_td]:whitespace-nowrap [&_td]:border-b [&_td]:border-stroke [&_td]:px-3 [&_td]:py-[15px] [&_td_small]:mt-1 [&_td_small]:block [&_td_small]:text-xs [&_td_small]:text-muted">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Class</th>
            <th>Parent</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>
                <strong>{s.name}</strong>
                <small>Roll {s.roll}</small>
              </td>
              <td>{s.className}</td>
              <td>{s.parent}</td>
              <td>
                <Badge tone={tone(s.status)}>
                  <AttendanceStatusIcon status={s.status} />
                  {s.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
