import { useTranslations } from 'next-intl';
import { ReactNode } from 'react';

import ButtonLink from '@/components/buttons/ButtonLink';
import PageHero from '@/components/layouts/PageHero';
import Section from '@/components/layouts/Section';
import { ROUTES } from '@/i18n/routes';

type Props = {
  /**
   * The delivered projects. They load their own data (and carry their own loading and error states),
   * so the route streams them
   */
  projects: ReactNode;
};

/**
 * The projects page: the hero, then the delivered projects and the way to estimate one's own
 */
const ProjectsPage = ({ projects }: Props) => {
  const t = useTranslations('ProjectsPage');

  return (
    <div className="flex flex-col self-stretch">
      <PageHero
        description={t('description')}
        eyebrow={t('eyebrow')}
        title={t('title')}
        className={`
          pb-6
          md:pb-10
        `}
      />
      <Section
        as="section"
        className={`
          flex-col gap-10 pb-10
          md:pb-16
        `}
      >
        {projects}
        <div>
          <ButtonLink href={ROUTES.simulator} size="lg" variant="outline">
            {t('estimate')}
          </ButtonLink>
        </div>
      </Section>
    </div>
  );
};

export default ProjectsPage;
