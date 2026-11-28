import { connection } from 'next/server';
import { setRequestLocale } from 'next-intl/server';

import { Locale } from '@/i18n/config';
import { getProjects } from '@/server/queries/project.queries';
import { PROJECTS_LIMIT } from '@/utils/project.constants';
import { toProject } from '@/utils/project.utils';

import ProjectsGallery from './ProjectsGallery';

type Props = {
  locale: Locale;
};

/**
 * Loads the published projects and renders them. A failed request throws, so the boundary around shows
 * the error (or offline) banner with a retry.
 */
const ProjectsData = async ({ locale }: Props) => {
  // read when the page is asked for: building the site must not need the database
  await connection();
  setRequestLocale(locale);

  const data = await getProjects(locale, PROJECTS_LIMIT);

  if ('error' in data) throw new Error(data.error);

  return <ProjectsGallery projects={data.map(record => toProject(record, locale))} />;
};

export default ProjectsData;
