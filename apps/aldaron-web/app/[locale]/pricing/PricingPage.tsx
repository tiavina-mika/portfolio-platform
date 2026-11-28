import { useTranslations } from 'next-intl';

import ButtonLink from '@/components/buttons/ButtonLink';
import CtaBand from '@/components/layouts/CtaBand';
import SectionIntro from '@/components/layouts/SectionIntro';
import Title from '@/components/typography/Title';
import Price from '@/containers/currency/Price';
import OptionLine from '@/containers/pricing/OptionLine';
import PlanCard from '@/containers/pricing/PlanCard';
import PriceList from '@/containers/pricing/PriceList';
import PricingSection from '@/containers/pricing/PricingSection';
import QuoteLine from '@/containers/pricing/QuoteLine';
import RuleBlock from '@/containers/pricing/RuleBlock';
import StepCard from '@/containers/pricing/StepCard';
import { ROUTES } from '@/i18n/routes';
import { FLUID_SECTION_TITLE_CLASS_NAME } from '@/utils/constants';

type Plan = { eyebrow: string; title: string; price: string; features: string[] };
type Step = { title: string; description: string };
type Example = { title: string; detail: string; price: string };
type Option = { label: string; price: string; description: string };
type Rule = { title: string; description: string };

// the second plan (mobile) is the one put forward
const FEATURED_PLAN_INDEX = 1;

// the head of a section is wider than the default 20 characters here: the sentences are longer
const INTRO_CLASS_NAME = 'max-w-[62ch]';
const TITLE_CLASS_NAME = `max-w-none ${FLUID_SECTION_TITLE_CLASS_NAME}`;

const GRID_CLASS_NAME = `
  m-0 grid list-none grid-cols-1 gap-4 p-0
  sm:grid-cols-2
  min-[56.25rem]:grid-cols-3
`;

/**
 * The offer and pricing page: what a screen costs per support, the process, the simulator, four
 * examples, the options and the rules. Static: the texts come from the translations.
 */
const PricingPage = () => {
  const t = useTranslations('PricingPage');

  const facts = t.raw('hero.facts') as string[];
  const plans = t.raw('plans.items') as Plan[];
  const steps = t.raw('flow.steps') as Step[];
  const examples = t.raw('examples.items') as Example[];
  const options = t.raw('options.items') as Option[];
  const rules = t.raw('rules.items') as Rule[];

  return (
    <div className="flex flex-col self-stretch">
      {/* ------------- hero ------------- */}
      <PricingSection aria-labelledby="pricing-title" className="items-start gap-6" hasDivider={false}>
        <Title
          gutterBottom={false}
          id="pricing-title"
          level={1}
          className={`
            max-w-[14ch]
            text-[length:clamp(40px,10vw,84px)]
            leading-none tracking-[-0.035em] text-balance
            md:text-[length:clamp(40px,10vw,84px)] md:leading-none
          `}
        >
          {t('hero.title')}
        </Title>
        <p className="max-w-[52ch] text-lg leading-[1.55] text-pretty text-muted-foreground">
          {t('hero.description')}
        </p>
        <div className={`
          flex flex-wrap gap-3
          max-[480px]:w-full max-[480px]:flex-col
        `}
        >
          <ButtonLink href={ROUTES.contact} size="lg" variant="brand">{t('hero.quote')}</ButtonLink>
          <ButtonLink href={ROUTES.simulator} size="lg" variant="outline">
            {t('hero.simulator')}
          </ButtonLink>
        </div>
        <ul
          className={`
            m-0 flex list-none flex-wrap gap-x-8 gap-y-3 p-0 font-mono text-[13px] leading-[1.4] font-medium
            tracking-[0.04em] text-muted-foreground
          `}
        >
          {facts.map(fact => (
            <li className="flex items-center gap-2" key={fact}>
              <span aria-hidden className="block size-1.5 flex-none bg-brand" />
              <Price text={fact} />
            </li>
          ))}
        </ul>
      </PricingSection>

      {/* ------------- plans ------------- */}
      <PricingSection aria-labelledby="pricing-plans" id="plans">
        <SectionIntro
          className={INTRO_CLASS_NAME}
          eyebrow={t('plans.eyebrow')}
          title={t('plans.title')}
          titleClassName={TITLE_CLASS_NAME}
          titleId="pricing-plans"
        />
        <ul className={GRID_CLASS_NAME}>
          {plans.map((plan, index) => (
            <li className="flex" key={plan.title}>
              <PlanCard
                {...plan}
                variant={index === FEATURED_PLAN_INDEX ? 'inverted' : 'default'}
              />
            </li>
          ))}
        </ul>
        <a
          href="#rules"
          className={`
            inline-flex min-h-11 w-max items-center self-start font-mono text-sm leading-normal font-medium
            text-brand-text underline
            hover:text-foreground
          `}
        >
          {t('plans.more')}
        </a>
      </PricingSection>

      {/* ------------- process ------------- */}
      <PricingSection aria-labelledby="pricing-flow" id="process">
        <SectionIntro
          className={INTRO_CLASS_NAME}
          eyebrow={t('flow.eyebrow')}
          title={t('flow.title')}
          titleClassName={TITLE_CLASS_NAME}
          titleId="pricing-flow"
        />
        <ol className={GRID_CLASS_NAME}>
          {steps.map((step, index) => (
            <li className="flex" key={step.title}>
              <StepCard {...step} number={index + 1} />
            </li>
          ))}
        </ol>
      </PricingSection>

      {/* ------------- simulator ------------- */}
      <PricingSection aria-labelledby="pricing-simulator" id="simulator">
        <CtaBand
          cta={{ label: t('simulator.cta'), href: ROUTES.simulator }}
          description={t('simulator.description')}
          eyebrow={t('simulator.eyebrow')}
          layout="block"
          title={t('simulator.title')}
          titleId="pricing-simulator"
          variant="inverted"
        />
      </PricingSection>

      {/* ------------- examples ------------- */}
      <PricingSection aria-labelledby="pricing-examples" id="examples">
        <SectionIntro
          className={INTRO_CLASS_NAME}
          eyebrow={t('examples.eyebrow')}
          title={t('examples.title')}
          titleClassName={TITLE_CLASS_NAME}
          titleId="pricing-examples"
        />
        <PriceList>
          {examples.map(example => (
            <QuoteLine key={example.title} {...example} />
          ))}
        </PriceList>
      </PricingSection>

      {/* ------------- options ------------- */}
      <PricingSection aria-labelledby="pricing-options" id="options">
        <SectionIntro
          className={INTRO_CLASS_NAME}
          description={t('options.description')}
          descriptionClassName="max-w-none"
          eyebrow={t('options.eyebrow')}
          title={t('options.title')}
          titleClassName={TITLE_CLASS_NAME}
          titleId="pricing-options"
        />
        <PriceList>
          {options.map(option => (
            <OptionLine key={option.label} {...option} />
          ))}
        </PriceList>
      </PricingSection>

      {/* ------------- rules ------------- */}
      <PricingSection aria-labelledby="pricing-rules" id="rules">
        <SectionIntro
          className={INTRO_CLASS_NAME}
          eyebrow={t('rules.eyebrow')}
          title={t('rules.title')}
          titleClassName={TITLE_CLASS_NAME}
          titleId="pricing-rules"
        />
        <ul className={GRID_CLASS_NAME}>
          {rules.map(rule => (
            <li className="flex" key={rule.title}>
              <RuleBlock {...rule} />
            </li>
          ))}
        </ul>
      </PricingSection>

      {/* ------------- contact ------------- */}
      {/* the footer already leaves 40px (64px from md) above its line: only the rest is added here */}
      <PricingSection
        aria-labelledby="pricing-contact"
        id="contact"
        className={`
          pb-2
          md:pb-0
          min-[56.25rem]:pb-4
        `}
      >
        <CtaBand
          cta={{ label: t('contact.cta'), href: ROUTES.contact }}
          description={t('contact.description')}
          layout="block"
          title={t('contact.title')}
          titleId="pricing-contact"
        />
      </PricingSection>
    </div>
  );
};

export default PricingPage;
