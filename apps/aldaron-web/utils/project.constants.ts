import { OfferIncludeEnum } from '@shared/types';

// the supports a project is delivered on, in the order they are filtered by and listed
export const PROJECT_SUPPORTS: OfferIncludeEnum[] = [
  OfferIncludeEnum.STATIC_WEBSITE,
  OfferIncludeEnum.WEB_APP,
  OfferIncludeEnum.MOBILE,
  OfferIncludeEnum.BACK_OFFICE,
];

// number of projects per page of the list
export const PROJECTS_PER_PAGE = 4;

// the list is filtered and paginated in the browser, so it is read in one go, up to this many
export const PROJECTS_LIMIT = 100;

// number of projects the home page shows
export const HOME_PROJECTS_LIMIT = 3;
