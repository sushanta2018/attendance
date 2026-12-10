import type { Meta, StoryObj } from '@storybook/react';
import { InputField } from '@attendly/ui';
const meta = {
  title: 'UI/Input Field',
  component: InputField,
  args: { label: 'School name', placeholder: 'Enter school name' },
} satisfies Meta<typeof InputField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: 'Westbrook Academy' } };
export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Unavailable' },
};
export const Required: Story = { args: { required: true } };
