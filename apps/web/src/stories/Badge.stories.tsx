import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '@attendly/ui';
const meta = {
  title: 'UI/Badge',
  component: Badge,
  args: { children: 'Status' },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Neutral: Story = {};
export const Success: Story = {
  args: { tone: 'success', children: 'Confirmed' },
};
export const Warning: Story = {
  args: { tone: 'warning', children: 'Needs attention' },
};
export const Error: Story = { args: { tone: 'error', children: 'Failed' } };
