import { ComponentProps, Suspense } from 'react';

import ProjectCardsSkeleton from './ProjectCardsSkeleton';
import ProjectsBoundary from './ProjectsBoundary';
import ProjectsData from './ProjectsData';

type Props = ComponentProps<typeof ProjectsData>;

/**
 * The list of the projects page: skeleton cards while the projects load, a banner with a retry (or an
 * offline notice) if they fail
 */
const Projects = (props: Props) => (
  <ProjectsBoundary>
    <Suspense fallback={<ProjectCardsSkeleton />}>
      <ProjectsData {...props} />
    </Suspense>
  </ProjectsBoundary>
);

export default Projects;
