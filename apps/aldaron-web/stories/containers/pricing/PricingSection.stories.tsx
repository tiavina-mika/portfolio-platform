import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import SectionIntro from '@/components/layouts/SectionIntro';
import PricingSectionComponent from '@/containers/pricing/PricingSection';

const meta = {
  title: 'Containers/Pricing/PricingSection',
  component: PricingSectionComponent,
  tags: ['autodocs'],
  args: {
    children: <SectionIntro eyebrow="Rules" title="What frames every project" />,
    hasDivider: true,
  },
} satisfies Meta<typeof PricingSectionComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutDivider: Story = { args: { hasDivider: false } };
