import { useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '@attendly/ui';
import { Icon } from '@attendly/icons';
import { attendanceStatuses } from './types';
import type { Student } from '../students';
import { Heading, InputField, SelectField } from '@attendly/ui';
import { Identity } from '../students';
import { StatusControls } from './components/StatusControls';
import { mockSchool } from '../../mockData/school';

export function Register({
  students,
  setStudents,
}: {
  students: Student[];
  setStudents: Dispatch<SetStateAction<Student[]>>;
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState(false);
  const filtered = students.filter((s) =>
    `${s.name} ${s.roll}`.toLowerCase().includes(query.toLowerCase()),
  );
  const update = (id: number, patch: Partial<Student>) => {
    setStudents((current) =>
      current.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    );
    setSaved(false);
  };
  const save = () => setSaved(true);
  const review = () => {
    save();
    navigate('/messages/review');
  };
  return (
    <>
      <Heading
        eyebrow={`DAILY REGISTER  /  ${mockSchool.className.toUpperCase()}`}
        title="Mark attendance"
        description="Take roll, add notes and review parent messages before you send."
        actions={
          <>
            <Button variant="secondary" onClick={save}>
              Save attendance
            </Button>
            <Button onClick={review}>
              <Icon name="chat" /> Review WhatsApp messages
            </Button>
          </>
        }
      />
      <div
        className={`mb-5 flex items-center gap-2 rounded-sm px-3.5 py-3 text-[13px] font-semibold [&_.icon]:text-sm ${saved ? 'bg-positive-soft text-positive' : 'bg-caution-soft text-caution'}`}
        role="status"
      >
        <Icon name={saved ? 'check' : 'warn'} />
        {saved
          ? 'Attendance saved for this demo session.'
          : 'You have unsaved changes. Save before leaving this register.'}
      </div>
      <Card className="mb-5">
        <div className="grid grid-cols-4 gap-3 max-sm:grid-cols-2">
          <InputField
            label="Date"
            type="date"
            defaultValue={new Date().toLocaleDateString('en-CA')}
          />
          <SelectField label="Class">
            <option>{mockSchool.grade}</option>
          </SelectField>
          <SelectField label="Section">
            <option>{mockSchool.section}</option>
          </SelectField>
          <SelectField label="Teacher">
            <option>{mockSchool.teacher}</option>
          </SelectField>
        </div>
        <div className="mt-3 hidden max-sm:block">
          <div className="relative flex items-center [&_.icon]:pointer-events-none [&_.icon]:absolute [&_.icon]:left-3 [&_.icon]:text-base [&_.icon]:text-muted [&_input]:w-full [&_input]:pl-10">
            <Icon name="search" />
            <Input
              aria-label="Search name or roll"
              placeholder="Search name or roll..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </Card>
      <Card className="p-5 max-sm:border-0 max-sm:bg-transparent max-sm:p-0 max-sm:shadow-none">
        <div className="mb-3 flex items-center justify-between gap-4 [&_p]:mb-1 [&_p]:text-xs [&_p]:text-muted max-sm:[&_p]:hidden [&_button]:whitespace-nowrap">
          <div>
            <h2>Class register</h2>
            <p>
              {filtered.length} students shown ·{' '}
              {attendanceStatuses
                .map(
                  (s) =>
                    `${s} ${students.filter((x) => x.status === s).length}`,
                )
                .join(' · ')}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="max-sm:hidden">
              <div className="relative flex items-center [&_.icon]:pointer-events-none [&_.icon]:absolute [&_.icon]:left-3 [&_.icon]:text-base [&_.icon]:text-muted [&_input]:w-full [&_input]:pl-10">
                <Icon name="search" />
                <Input
                  aria-label="Search name or roll"
                  placeholder="Search name or roll..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>
            <Button
              variant="secondary"
              onClick={() => {
                setStudents((v) => v.map((s) => ({ ...s, status: 'Present' })));
                setSaved(false);
              }}
            >
              <Icon name="check" /> Mark all present
            </Button>
          </div>
        </div>
        <div
          className="grid grid-cols-[minmax(160px,2fr)_minmax(130px,1fr)_minmax(300px,1.8fr)_minmax(120px,.7fr)] items-center gap-3 rounded-sm bg-canvas px-3 py-2.5 text-xs text-muted max-lg:grid-cols-[minmax(140px,1fr)_minmax(240px,2fr)_minmax(100px,1fr)] max-lg:[&>span:nth-child(2)]:hidden max-sm:hidden"
          aria-hidden="true"
        >
          <span>Student</span>
          <span>Parent contact</span>
          <span>Attendance</span>
          <span>Note</span>
        </div>
        <div className="max-sm:grid max-sm:gap-3">
          {filtered.map((s) => (
            <div
              className="grid grid-cols-[minmax(160px,2fr)_minmax(130px,1fr)_minmax(300px,1.8fr)_minmax(120px,.7fr)] items-center gap-3 border-b border-stroke px-3 py-3.5 text-[13px] max-lg:grid-cols-[minmax(140px,1fr)_minmax(240px,2fr)_minmax(100px,1fr)] max-sm:grid-cols-1 max-sm:gap-2.5 max-sm:rounded-md max-sm:border max-sm:bg-surface max-sm:p-3.5 max-sm:shadow-card [&>input]:min-h-[42px] [&>input]:w-full"
              key={s.id}
            >
              <Identity student={s} />
              <div className="text-muted max-lg:hidden">{s.phone}</div>
              <StatusControls
                student={s}
                onChange={(status) => update(s.id, { status })}
              />
              <Input
                aria-label={`Note for ${s.name}`}
                placeholder="Add a note"
                value={s.note ?? ''}
                onChange={(e) => update(s.id, { note: e.target.value })}
              />
            </div>
          ))}
          {!filtered.length && <p>No students match your search.</p>}
        </div>
        <div className="flex items-center justify-between gap-3 pt-3 text-xs text-muted max-sm:hidden">
          <span>Attendance is not sent to parents until you confirm.</span>
          <Button onClick={review}>
            Save &amp; review <Icon name="arrow" />
          </Button>
        </div>
      </Card>
      <div className="hidden bg-surface p-4 max-sm:-mx-4 max-sm:mt-4 max-sm:block [&_small]:text-xs [&_small]:text-muted [&>div]:mt-2 [&>div]:flex [&>div]:gap-2 [&_button]:flex-1">
        <small>Save to review before sending any messages.</small>
        <div>
          <Button variant="secondary" onClick={save}>
            Save
          </Button>
          <Button onClick={review}>
            Save &amp; review <Icon name="arrow" />
          </Button>
        </div>
      </div>
    </>
  );
}
