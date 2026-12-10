import type { Meta, StoryObj } from '@storybook/react';
import { Metrics } from '@attendly/ui';
const items = [
  { label: 'Enrolled', value: '120', detail: 'Students in the sample' },
  { label: 'Present', value: '112', detail: 'Today' },
  { label: 'Absent', value: '8', detail: 'Today' },
  { label: 'Late', value: '2', detail: 'Today' },
];
const meta = {
  title: 'UI/Metrics',
  component: Metrics,
  args: { eyebrow: 'OVERVIEW', items },
} satisfies Meta<typeof Metrics>;
export default meta;
type Story = StoryObj<typeof meta>;
export const FourItems: Story = {};
export const ThreeItems: Story = { args: { items: items.slice(0, 3) } };
export const WithoutEyebrow: Story = { args: { eyebrow: undefined } };
