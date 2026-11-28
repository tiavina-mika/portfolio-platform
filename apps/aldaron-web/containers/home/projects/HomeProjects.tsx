import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import ButtonLink from '@/components/buttons/ButtonLink';
import PageSection from '@/components/layouts/PageSection';
import SectionIntro from '@/components/layouts/SectionIntro';
import {
  Card, CardContent, CardDescription, CardEyebrow, CardHeader, CardTitle,
} from '@/components/ui/Card';
import Price from '@/containers/currency/Price';
import ProjectScreenshot from '@/containers/project/ProjectScreenshot';
import { ROUTES } from '@/i18n/routes';
import { IProject } from '@/types/project.type';

const TITLE_ID = 'home-projects-title';

type Props = {
  projects: IProject[];
};

/**
 * The latest delivered products at a fixed price: what it is, what it is made of, how long it took and
 * what it cost, then the link to every project
 */
const HomeProjects = ({ projects }: Props) => {
  const t = useTranslations('Home.projects');
  // the kinds of project are named once, with the messages of the projects page
  const tProjects = useTranslations('ProjectsPage');

  return (
    <PageSection aria-labelledby={TITLE_ID} id="projects">
      <SectionIntro eyebrow={t('eyebrow')} title={t('title')} titleId={TITLE_ID} />
      <ul
        className={'m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(280px,1fr))] items-stretch gap-4 p-0'}
      >
        {projects.map(({
          id, name, summary, type, imageUrl, deliverables, leadTimeWeeks, price,
        }) => {
          // only the facts filled in for the project are shown
          const facts = [
            ...deliverables.map(({ support }) => tProjects(`supports.${support}`)),
            ...(leadTimeWeeks ? [tProjects('weeks', { count: leadTimeWeeks })] : []),
            ...(price ? [<Price amount={price} key="price" />] : []),
          ];

          return (
            <li className="flex" key={id}>
              <Card as="article">
                <CardHeader>
                  <div>
                    {type && <CardEyebrow>{tProjects(`types.${type}`)}</CardEyebrow>}
                    <CardTitle gutterBottom={false} level={3}>{name}</CardTitle>
                    <CardDescription>{summary}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="gap-4">
                  <ProjectScreenshot
                    alt={tProjects('screenshotAlt', { name })}
                    imageUrl={imageUrl}
                    placeholder={tProjects('screenshot')}
                  />
                  {facts.length > 0 && (
                    <span className="font-mono text-[13px] leading-normal text-muted-foreground">
                      {facts.map((fact, index) => (
                        <Fragment key={index}>
                          {index > 0 && ' · '}
                          {fact}
                        </Fragment>
                      ))}
                    </span>
                  )}
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ul>
      <div>
        <ButtonLink href={ROUTES.projects.root} size="lg" variant="outline">{t('all')}</ButtonLink>
      </div>
    </PageSection>
  );
};

export default HomeProjects;
