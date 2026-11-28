import { ReactNode } from 'react';

import Section from '@/components/layouts/Section';
import { cn } from '@/utils/app.utils';

type Props = {
  children: ReactNode;
  /**
   * Draws the line that separates the section from the one above. The first section of a page has none.
   * @default true
   */
  hasDivider?: boolean;
  /**
   * The id of the section, for an anchor link
   */
  id?: string;
  /**
   * Names the section by the id of its title
   */
  'aria-labelledby'?: string;
  className?: string;
};

/**
 * A band of the pricing page: a vertical rhythm of 80px (48px under 900px) and a line above it that
 * stays inside the margins of the page, like the one of the navigation bar. The children are stacked
 * with a 32px gap.
 */
const PricingSection = ({
  children, hasDivider = true, id, 'aria-labelledby': ariaLabelledBy, className,
}: Props) => (
  <Section
    aria-labelledby={ariaLabelledBy}
    as="section"
    className="flex-col"
    id={id}
    rootClassName="scroll-mt-4"
  >
    <div
      className={cn(
        `
          flex flex-col gap-8 py-12
          min-[56.25rem]:py-20
        `,
        hasDivider && 'border-t border-border',
        className
      )}
    >
      {children}
    </div>
  </Section>
);

export default PricingSection;
