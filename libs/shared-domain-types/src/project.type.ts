import type { ISEOFields, OfferIncludeEnum } from '@shared/types';

export interface IProjectTranslatedFields extends ISEOFields {
  description?: string;
  title?: string;
  name?: string;
  content?: string;
  societyDescription?: string;
}

export interface IProjectUrl {
  url: string;
}

// what was delivered on one support of a project, and how many screens it took
export interface IProjectDelivery {
  support: OfferIncludeEnum;
  screens: number;
}
