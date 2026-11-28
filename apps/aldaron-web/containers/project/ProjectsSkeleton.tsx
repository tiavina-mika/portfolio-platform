import PageHeroSkeleton from '@/components/layouts/PageHeroSkeleton';
import Section from '@/components/layouts/Section';

import ProjectCardsSkeleton from './ProjectCardsSkeleton';

/**
 * The projects page while it loads: the hero, then the cards
 */
const ProjectsSkeleton = () => (
  <div className="self-stretch">
    <Section className="flex-col pb-12">
      <PageHeroSkeleton titleWidth="85%" />
      <ProjectCardsSkeleton />
    </Section>
  </div>
);

export default ProjectsSkeleton;
