import { cn } from '@/utils/app.utils';
import { FLUID_SECTION_TITLE_CLASS_NAME } from '@/utils/constants';

import SectionIntro from './SectionIntro';
import ButtonLink from '../buttons/ButtonLink';

type Props = {
  /**
   * `inverted` is the band put forward (ink on the page): one per page, for the main call
   * @default card
   */
  variant?: 'card' | 'inverted';
  /**
   * `row` puts the button beside the text, `stacked` under it. `block` is stacked too, with a title that
   * grows with the screen and tighter side margins.
   * @default row
   */
  layout?: 'row' | 'stacked' | 'block';
  eyebrow?: string;
  title: string;
  description?: string;
  /**
   * The id of the title, for the `aria-labelledby` of the section around the band
   */
  titleId?: string;
  /**
   * The button: an internal path of `ROUTES` and its label
   */
  cta: { label: string; href: string };
};

/**
 * A band that ends a page or a section with one call to action: a title, a sentence and a brand button
 */
const CtaBand = ({
  variant = 'card',
  layout = 'row',
  eyebrow,
  title,
  description,
  titleId,
  cta,
}: Props) => {
  const isInverted = variant === 'inverted';
  const isRow = layout === 'row';
  const isBlock = layout === 'block';
  // a block spaces its title, sentence and button alike: closer on the inverted surface
  const blockGapClassName = isInverted ? 'gap-4' : 'gap-6';

  return (
    <div
      className={cn(
        `
          flex gap-8 p-6
          md:p-10
        `,
        isInverted ? 'rounded-lg bg-primary text-primary-foreground' : `
          rounded-xl border border-border bg-card
        `,
        isRow ? 'flex-wrap items-center justify-between' : 'flex-col items-start gap-4',
        isBlock && [`
          px-6 py-8
          md:px-6 md:py-8
        `, blockGapClassName]
      )}
    >
      <SectionIntro
        className={cn(isRow ? 'max-w-[52ch]' : 'gap-4', isBlock && blockGapClassName)}
        description={description}
        eyebrow={eyebrow}
        eyebrowClassName={cn(isInverted && 'text-primary-foreground/85')}
        title={title}
        titleId={titleId}
        descriptionClassName={cn(
          isInverted && 'text-primary-foreground/88',
          isBlock && (isInverted ? 'text-primary-foreground/85' : 'max-w-none')
        )}
        titleClassName={cn(
          isRow && 'max-w-none',
          isBlock && ['max-w-none', FLUID_SECTION_TITLE_CLASS_NAME]
        )}
      />
      <ButtonLink href={cta.href} size="lg" variant="brand">{cta.label}</ButtonLink>
    </div>
  );
};

export default CtaBand;
