import type { Meta, StoryObj } from '@storybook/react';
import { Button, Popover } from '@attendly/ui';
const meta = {
  title: 'UI/Popover',
  component: Popover,
  args: {
    trigger: <Button variant="secondary">Open popover</Button>,
    children: (
      <div className="grid gap-1">
        <strong>Account</strong>
        <span className="text-sm text-muted">Popover content</span>
      </div>
    ),
  },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
