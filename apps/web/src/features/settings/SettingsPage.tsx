import { Button, Card } from '@attendly/ui';
import { Heading, InputField, SelectField } from '@attendly/ui';
import { mockSchool } from '../../mockData/school';

export function Settings() {
  return (
    <>
      <Heading
        eyebrow="ADMINISTRATION  /  WORKSPACE"
        title="Settings"
        description="Manage your school, academic structure, roles and parent communications."
      />
      <div className="grid grid-cols-2 gap-5 max-lg:grid-cols-1 max-sm:gap-3 [&_label]:mt-3.5 [&_p]:text-xs [&_p]:text-muted">
        <Card>
          <h2>School profile</h2>
          <p>Shown in the application and parent messages.</p>
          <InputField label="School name" defaultValue={mockSchool.name} />
          <InputField label="School email" defaultValue={mockSchool.email} />
          <SelectField label="Time zone">
            <option>{mockSchool.timeZone}</option>
          </SelectField>
        </Card>
        <Card>
          <h2>Academic settings</h2>
          <p>Control the active year and default roll-call window.</p>
          <SelectField label="Academic year">
            <option>{mockSchool.academicYear}</option>
          </SelectField>
          <InputField
            label="Attendance opens"
            defaultValue={mockSchool.attendanceOpens}
          />
          <InputField label="Late after" defaultValue={mockSchool.lateAfter} />
        </Card>
        <Card>
          <h2>People and classes</h2>
          <p>Manage school access and class structure.</p>
          <div className="border-b border-stroke py-4 font-semibold [&_span]:float-right [&_span]:font-normal [&_span]:text-muted">
            Classes and sections <span>Demo</span>
          </div>
          <div className="border-b border-stroke py-4 font-semibold [&_span]:float-right [&_span]:font-normal [&_span]:text-muted">
            Teachers <span>Demo</span>
          </div>
          <div className="border-b border-stroke py-4 font-semibold [&_span]:float-right [&_span]:font-normal [&_span]:text-muted">
            User roles <span>Demo</span>
          </div>
        </Card>
        <Card>
          <h2>WhatsApp &amp; consent</h2>
          <p>Manage how the school contacts guardians.</p>
          <div className="mb-5 flex items-center gap-2 rounded-sm bg-caution-soft px-3.5 py-3 text-[13px] font-semibold text-caution max-sm:mb-4 [&_.icon]:text-sm">
            WhatsApp not connected
          </div>
          <SelectField label="Default message preferences">
            <option>Absence and late arrival</option>
          </SelectField>
          <p>Settings are not saved in demo mode.</p>
          <Button variant="secondary" disabled>
            Manage connection
          </Button>
        </Card>
      </div>
    </>
  );
}
