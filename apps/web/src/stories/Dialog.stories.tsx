import type { Meta, StoryObj } from '@storybook/react';
import { Button, Dialog } from '@attendly/ui';
const meta = {
  title: 'UI/Dialog',
  component: Dialog,
  args: {
    title: 'Review changes',
    trigger: <Button>Open dialog</Button>,
    children: (
      <p className="my-4 text-sm text-muted">
        This interactive example supports keyboard focus, Escape, and closing
        the dialog.
      </p>
    ),
  },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
