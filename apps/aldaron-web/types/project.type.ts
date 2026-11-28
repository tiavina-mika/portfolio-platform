
import type { Locale } from '@/i18n/config';
import type { IFileCloud } from '@/types/app.type';
import type { IProjectDelivery, IProjectTranslatedFields } from '@shared/domain-types';

/**
 * A project as the database answers it. What was delivered is optional: a project can be published
 * before it is filled in.
 */
export interface IProjectRecord {
  id: string;
  translated: Record<Locale, IProjectTranslatedFields>;
  previewImage?: IFileCloud;
  image?: IFileCloud;
  types?: string[];
  deliverables?: IProjectDelivery[];
  leadTimeWeeks?: number;
  // in euros
  price?: number;
}

/**
 * A delivered project, in the language of the page
 */
export interface IProject {
  id: string;
  name: string;
  summary: string;
  // the kind of project, a key of the `ProjectsPage.types` messages
  type?: string;
  imageUrl?: string;
  deliverables: IProjectDelivery[];
  leadTimeWeeks?: number;
  price?: number;
}
