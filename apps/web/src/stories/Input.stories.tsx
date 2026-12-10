import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '@attendly/ui';
const meta = {
  title: 'UI/Input',
  component: Input,
  args: { 'aria-label': 'Example input', placeholder: 'Enter a value' },
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Empty: Story = {};
export const WithValue: Story = { args: { defaultValue: 'Sample value' } };
export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Unavailable' },
};
export const Invalid: Story = {
  args: {
    'aria-invalid': true,
    defaultValue: 'Invalid value',
    'aria-describedby': 'input-error',
  },
  render: (args) => (
    <div className="grid gap-2">
      <Input {...args} />
      <p id="input-error" className="text-sm text-negative">
        Please enter a valid value.
      </p>
    </div>
  ),
};
