import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '@attendly/ui';
const meta = {
  title: 'UI/Card',
  component: Card,
  args: {
    children: (
      <div>
        <h2 className="text-lg font-semibold">Card title</h2>
        <p className="mt-2 text-sm text-muted">
          Use cards to group related information.
        </p>
      </div>
    ),
  },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
