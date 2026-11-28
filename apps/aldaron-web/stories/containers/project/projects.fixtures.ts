import { OfferIncludeEnum } from '@shared/types';

import { IProject } from '@/types/project.type';

const {
  STATIC_WEBSITE, WEB_APP, MOBILE, BACK_OFFICE,
} = OfferIncludeEnum;

export const PROJECT_FIXTURES: IProject[] = [
  {
    id: 'delivery',
    name: 'Tsara Livraison',
    type: 'foodTech',
    summary: 'Meal delivery app for a startup, with a back office to follow orders and couriers.',
    imageUrl: '/images/developer-illustration.jpg',
    deliverables: [{ support: MOBILE, screens: 110 }, { support: BACK_OFFICE, screens: 20 }],
    leadTimeWeeks: 8,
    price: 3500,
  },
  {
    id: 'booking',
    name: 'Fanilo Santé',
    type: 'utility',
    summary: 'Online appointment booking for medical practices, with a management area.',
    deliverables: [{ support: WEB_APP, screens: 60 }, { support: BACK_OFFICE, screens: 25 }],
    leadTimeWeeks: 5,
    price: 2000,
  },
  {
    id: 'travel',
    name: 'Ravinala Voyages',
    type: 'travel',
    summary: 'Showcase site for a tour operator: tours, gallery, quote request form.',
    deliverables: [{ support: STATIC_WEBSITE, screens: 40 }],
    leadTimeWeeks: 3,
    price: 1500,
  },
  // published before what it delivered was filled in
  {
    id: 'bare',
    name: 'Zanaka Boutique',
    summary: 'Online store for a local maker.',
    deliverables: [],
  },
  {
    id: 'school',
    name: 'Hasina Académie',
    type: 'education',
    summary: 'Online learning platform: courses, student tracking and administration.',
    deliverables: [{ support: WEB_APP, screens: 70 }, { support: MOBILE, screens: 60 }],
    leadTimeWeeks: 12,
    price: 6400,
  },
];
