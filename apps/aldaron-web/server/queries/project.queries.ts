import { TargetEnum } from '@shared/types';
import { cacheLife, cacheTag } from 'next/cache';

import { getParseServer } from '@/config/parse-server.config';
import { defaultLocale, Locale } from '@/i18n/config';
import { IServerResponse } from '@/types/app.type';
import { IProjectRecord } from '@/types/project.type';
import { collections } from '@/utils/constants';
import { serializeParseObject } from '@/utils/parse.utils';

const Parse = getParseServer();

/**
 * The published projects of the Aldaron website, the most recently started first
 * @param locale the language of the page; the default one is read too, for what is not translated
 * @param limit
 */
export const getProjects = async (
  locale: Locale,
  limit: number
): Promise<IServerResponse<IProjectRecord[]>> => {
  'use cache';
  cacheLife('minutes');
  cacheTag('projects');

  try {
    const projects = await new Parse.Query(collections.Project)
      // a project names one website: one without a target is the portfolio's
      .equalTo('target', TargetEnum.AGENCY)
      .equalTo('deleted', false)
      .equalTo('active', true)
      .select([
        `translated.${locale}`, `translated.${defaultLocale}`, 'previewImage', 'image', 'types',
        'deliverables', 'leadTimeWeeks', 'price',
      ])
      .descending('dateStart')
      .addDescending('createdAt')
      .limit(limit)
      .find();

    return serializeParseObject<IProjectRecord[]>(projects);
  }
  catch (error) {
    console.error('getProjects failed: ', error);

    return { error: (error as Error).message };
  }
};
