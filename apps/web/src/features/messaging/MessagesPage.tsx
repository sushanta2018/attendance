import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, Card } from '@attendly/ui';
import { Icon } from '@attendly/icons';
import type { Student } from '../students';
import { Heading, InputField, SelectField } from '@attendly/ui';
import { mockSchool } from '../../mockData/school';

export function Messages({
  students,
  review = false,
}: {
  students: Student[];
  review?: boolean;
}) {
  const navigate = useNavigate();
  const [template, setTemplate] = useState('Absence notice');
  const [selected, setSelected] = useState<number[]>(
    students
      .filter((s) => s.consent && s.status !== 'Present')
      .map((s) => s.id),
  );
  const recipient = students.find((s) => selected.includes(s.id));
  return (
    <>
      <Heading
        eyebrow="FAMILY UPDATES  /  WHATSAPP"
        title={review ? 'Review messages' : 'WhatsApp communications'}
        description={
          review
            ? 'Check the recipients and message before sending.'
            : 'Review attendance updates to families that opted in.'
        }
      />
      <div className="mb-5 flex items-center gap-2 rounded-sm bg-caution-soft px-3.5 py-3 text-[13px] font-semibold text-caution max-sm:mb-4 [&_.icon]:text-sm">
        WhatsApp is not connected. This is a demo preview; no messages can be
        sent.
      </div>
      <div className="mb-5 grid grid-cols-2 gap-5 max-sm:grid-cols-1 max-sm:gap-3 [&_p]:text-xs [&_p]:text-muted">
        <Card>
          <h2>{review ? 'Recipients' : 'Message templates'}</h2>
          <p>
            {review
              ? `${selected.length} selected · ${mockSchool.className}`
              : 'Choose the update you want to preview.'}
          </p>
          {review ? (
            <div className="[&>p]:text-caution">
              {students
                .filter((s) => s.status !== 'Present')
                .map((s) => (
                  <label
                    className="flex items-center justify-between py-2.5 [&_small]:ml-5 [&_small]:block [&_small]:text-muted"
                    key={s.id}
                  >
                    <span>
                      <input
                        type="checkbox"
                        checked={selected.includes(s.id)}
                        disabled={!s.consent}
                        onChange={(e) =>
                          setSelected((v) =>
                            e.target.checked
                              ? [...v, s.id]
                              : v.filter((id) => id !== s.id),
                          )
                        }
                      />{' '}
                      <strong>{s.parent}</strong>
                      <small>{s.name}</small>
                    </span>
                    <Badge tone={s.consent ? 'success' : 'warning'}>
                      <Icon name={s.consent ? 'check' : 'warn'} />
                      {s.consent ? 'Consent on' : 'Not recorded'}
                    </Badge>
                  </label>
                ))}
              <p>Contacts without recorded consent are excluded.</p>
            </div>
          ) : (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {['Absence notice', 'Late arrival', 'Attendance summary'].map(
                (t) => (
                  <Button
                    key={t}
                    variant={template === t ? 'primary' : 'secondary'}
                    onClick={() => setTemplate(t)}
                  >
                    {t}
                  </Button>
                ),
              )}
            </div>
          )}
          {!review && (
            <div className="mt-[18px] grid grid-cols-2 gap-3">
              <InputField
                label="Date"
                type="date"
                defaultValue={new Date().toLocaleDateString('en-CA')}
              />
              <SelectField label="Recipients">
                <option>{mockSchool.className} · eligible contacts</option>
              </SelectField>
            </div>
          )}
        </Card>
        <Card>
          <label className="grid gap-1.5 text-[13px] font-semibold text-ink [&_select]:h-11 [&_select]:w-full [&_select]:rounded-sm [&_select]:border [&_select]:border-stroke [&_select]:bg-surface [&_select]:px-3 [&_select]:font-normal [&_select]:text-muted">
            Template
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
            >
              <option>Absence notice</option>
              <option>Late arrival</option>
              <option>Attendance summary</option>
            </select>
          </label>
          <div className="my-5 rounded-md bg-positive-soft p-5 leading-relaxed [&_small]:text-[11px] [&_small]:text-positive [&_p]:my-2.5 [&_p]:text-sm [&_p]:text-ink">
            <small>WHATSAPP PREVIEW</small>
            <p>
              Hi {recipient?.parent || 'Parent'},{' '}
              {recipient?.name || 'your child'} was marked{' '}
              {template === 'Late arrival'
                ? 'late'
                : template === 'Attendance summary'
                  ? 'in the attendance register'
                  : 'absent'}{' '}
              today. Please contact the school if this is unexpected. Thank you,
              {mockSchool.name}.
            </p>
            <small>{mockSchool.name} · Demo preview</small>
          </div>
          {review ? (
            <>
              <Button disabled>
                <Icon name="chat" /> Send messages
              </Button>{' '}
              <Button
                variant="secondary"
                onClick={() => navigate('/attendance')}
              >
                Back to register
              </Button>
            </>
          ) : (
            <Button
              variant="secondary"
              onClick={() => navigate('/messages/review')}
            >
              Review recipients <Icon name="right" />
            </Button>
          )}
        </Card>
      </div>
      {!review && (
        <Card className="[&_p]:text-xs [&_p]:text-muted">
          <h2>Message history</h2>
          <p>Recent attendance updates</p>
          <div className="px-2.5 py-12 text-center">
            <strong>No messages yet</strong>
            <p>Messages will appear here when a provider is connected.</p>
          </div>
        </Card>
      )}
    </>
  );
}
