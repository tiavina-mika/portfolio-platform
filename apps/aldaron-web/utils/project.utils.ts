import sortBy from 'lodash/sortBy';

import { Locale } from '@/i18n/config';
import { IProject, IProjectRecord } from '@/types/project.type';

import { PROJECT_SUPPORTS } from './project.constants';
import { getTranslatedField } from './translation.utils';

/**
 * A stored project in the language of the page, its supports in the order of the filter and its card
 * picture: the preview one, or the main one without it
 */
export const toProject = (record: IProjectRecord, locale: Locale): IProject => ({
  id: record.id,
  name: getTranslatedField(record.translated, locale, 'name'),
  summary: getTranslatedField(record.translated, locale, 'description'),
  type: record.types?.[0],
  imageUrl: record.previewImage?.url ?? record.image?.url,
  deliverables: sortBy(record.deliverables ?? [], ({ support }) => PROJECT_SUPPORTS.indexOf(support)),
  leadTimeWeeks: record.leadTimeWeeks,
  price: record.price,
});
