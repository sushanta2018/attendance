import type { Meta, StoryObj } from '@storybook/react';
import { Button, Heading } from '@attendly/ui';
const meta = {
  title: 'UI/Heading',
  component: Heading,
  args: {
    eyebrow: 'WORKSPACE',
    title: 'Page heading',
    description: 'A short description of the page.',
  },
} satisfies Meta<typeof Heading>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithAction: Story = {
  args: { actions: <Button>Primary action</Button> },
};
