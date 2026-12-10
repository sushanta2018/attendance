import type { Meta, StoryObj } from '@storybook/react';
import { Icon, iconNames } from '@attendly/icons';

const meta = {
  title: 'UI/Icons',
  component: Icon,
  args: { name: 'home' },
} satisfies Meta<typeof Icon>;
export default meta;

type Story = StoryObj<typeof meta>;
export const AllIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
      {iconNames.map((name) => (
        <div key={name} style={{ display: 'grid', gap: 8, width: 76 }}>
          <Icon name={name} style={{ fontSize: 20 }} />
          <span>{name}</span>
        </div>
      ))}
    </div>
  ),
};

export const AccessibleIcon: Story = {
  args: { name: 'info', label: 'Information' },
};
