import type { Meta, StoryObj } from '@storybook/react';
import { SelectField } from '@attendly/ui';
const meta = {
  title: 'UI/Select Field',
  component: SelectField,
  args: {
    label: 'Class',
    children: (
      <>
        <option>Grade 7</option>
        <option>Grade 8</option>
        <option>Grade 9</option>
      </>
    ),
  },
} satisfies Meta<typeof SelectField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
