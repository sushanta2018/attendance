import { useState } from 'react';
import { Badge, Button, Card, Input } from '@attendly/ui';
import { Icon } from '@attendly/icons';
import type { Student } from './types';
import { Heading, Metrics } from '@attendly/ui';
import { Identity } from './components/Identity';

export function Directory({ students }: { students: Student[] }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Student | null>(null);
  const filtered = students.filter((s) =>
    `${s.name} ${s.parent}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <Heading
        eyebrow="PEOPLE  /  DIRECTORY"
        title="Students & parents"
        description="Find student records and see how each family prefers to hear from the school."
      />
      <Metrics
        eyebrow="THIS PERIOD"
        items={[
          {
            label: 'Enrolled students',
            value: students.length,
            detail: 'Sample class',
          },
          {
            label: 'WhatsApp opt-ins',
            value: students.filter((s) => s.consent).length,
            detail: 'Sample contacts',
          },
          {
            label: 'Needs review',
            value: students.filter((s) => !s.consent).length,
            detail: 'Consent not recorded',
          },
        ]}
      />
      <Card>
        <div className="mb-3 flex items-center justify-between gap-4 [&_p]:mb-1 [&_p]:text-xs [&_p]:text-muted max-sm:[&_p]:hidden [&_button]:whitespace-nowrap">
          <div>
            <h2>Student directory</h2>
            <p>Showing {filtered.length} students</p>
          </div>
          <div className="relative flex items-center [&_.icon]:pointer-events-none [&_.icon]:absolute [&_.icon]:left-3 [&_.icon]:text-base [&_.icon]:text-muted [&_input]:w-full [&_input]:pl-10">
            <Icon name="search" />
            <Input
              aria-label="Search students or guardians"
              placeholder="Search students or guardians..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="overflow-x-auto [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_th]:bg-canvas [&_th]:p-3 [&_th]:text-[11px] [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-wide [&_th]:text-muted [&_td]:whitespace-nowrap [&_td]:border-b [&_td]:border-stroke [&_td]:px-3 [&_td]:py-[15px] [&_td_small]:mt-1 [&_td_small]:block [&_td_small]:text-xs [&_td_small]:text-muted">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Guardian</th>
                <th>WhatsApp</th>
                <th>Consent</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>
                    <Identity student={s} />
                  </td>
                  <td>{s.className}</td>
                  <td>{s.parent}</td>
                  <td>{s.phone}</td>
                  <td>
                    <Badge tone={s.consent ? 'success' : 'warning'}>
                      <Icon name={s.consent ? 'check' : 'warn'} />
                      {s.consent ? 'Consent on' : 'Not recorded'}
                    </Badge>
                  </td>
                  <td>
                    <Button variant="secondary" onClick={() => setSelected(s)}>
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {selected && (
          <div className="mb-6 rounded-sm bg-brand-soft px-4 py-3 text-[13px] text-brand-hover [&_button]:font-bold [&_button]:text-brand">
            <strong>{selected.name}</strong> · {selected.className} ·{' '}
            {selected.parent} · {selected.phone}{' '}
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        )}
      </Card>
    </>
  );
}
