import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import OptionLine from '@/containers/pricing/OptionLine';
import PriceListComponent from '@/containers/pricing/PriceList';
import QuoteLine from '@/containers/pricing/QuoteLine';

const meta = {
  title: 'Containers/Pricing/PriceList',
  component: PriceListComponent,
  tags: ['autodocs'],
  args: { children: null },
} satisfies Meta<typeof PriceListComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Quotes: Story = {
  args: {
    children: (
      <>
        <QuoteLine
          detail="An idea · simple 30-screen web app · 15-screen back office"
          price="€1,500"
          title="First version of a SaaS"
        />
        <QuoteLine
          detail="A requirements document · 40 mobile screens · 15-screen back office"
          price="€2,000"
          title="MVP with a simple back office"
        />
        <QuoteLine
          detail="A mockup · 180 mobile screens · 40-screen back office · highly business-specific"
          price="€8,400"
          title="Mobile app with a complex back office"
        />
      </>
    ),
  },
};

export const Options: Story = {
  args: {
    children: (
      <>
        <OptionLine
          description="€8 per screen from an idea, €6 from a specification."
          label="Mockups (if not provided)"
          price="€6 to €8 / screen"
        />
        <OptionLine
          description="For the first integration. €22 per additional integration."
          label="Online payment"
          price="€500"
        />
        <OptionLine
          description="Real-time messaging between users."
          label="Instant chat"
          price="€500"
        />
      </>
    ),
  },
};
