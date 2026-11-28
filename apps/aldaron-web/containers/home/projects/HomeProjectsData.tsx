import { connection } from 'next/server';
import { setRequestLocale } from 'next-intl/server';

import { Locale } from '@/i18n/config';
import { getProjects } from '@/server/queries/project.queries';
import { HOME_PROJECTS_LIMIT } from '@/utils/project.constants';
import { toProject } from '@/utils/project.utils';

import HomeProjects from './HomeProjects';

type Props = {
  locale: Locale;
};

/**
 * Loads the latest projects of the home page. The page lives without this section: it is left out when
 * no project is published, or when they cannot be read (the query logs why).
 */
const HomeProjectsData = async ({ locale }: Props) => {
  // read when the page is asked for: building the site must not need the database
  await connection();
  setRequestLocale(locale);

  const data = await getProjects(locale, HOME_PROJECTS_LIMIT);

  if ('error' in data || data.length === 0) return null;

  return <HomeProjects projects={data.map(record => toProject(record, locale))} />;
};

export default HomeProjectsData;
