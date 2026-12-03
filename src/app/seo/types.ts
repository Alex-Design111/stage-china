// Shared shapes for the search-focused pages: services, cities, event support and guides.
export type Faq = { q: string; a: string };

// A block of body text: a heading, paragraphs and an optional bullet list
export type TextBlock = { h: string; p: string[]; list?: string[] };

export type ServicePage = {
  id: string;            // URL: /services/<id>
  name: string;          // short name for cards and menus
  updated: string;       // last real edit, for the sitemap
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;         // two sentences under the H1
  image: string;
  imageAlt: string;
  blocks: TextBlock[];
  handle: string[];      // "What we handle"
  cases: string[];       // case ids
  cities: string[];      // city ids
  faq: Faq[];
};

export type CityPage = {
  id: string;            // URL: /event-production-<id>
  name: string;
  updated: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  officeId: string;      // team office shown on the page (content.team.offices)
  blocks: TextBlock[];
  venues: { name: string; note: string }[];
  notes: { h: string; p: string }[];
  cases: string[];
  services: string[];
  faq: Faq[];
};

export type Guide = {
  id: string;            // URL: /guides/<id>
  title: string;         // card title
  published: string;
  updated: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  blocks: TextBlock[];
  services: string[];
  cities: string[];
  cases: string[];
  venues?: string[];     // venue page ids linked from the guide
};

// Venue pages: /venues/<id>. A shortlist of unique spaces, grouped by type.
export type Venue = {
  name: string;
  zh?: string;           // Chinese name, shown small after the name
  area?: string;
  kind: string;          // what the place is
  size?: string;         // only when a source gives it
  about: string;
  caseId?: string;       // our own event there
  photo?: string;        // our own photo or one from the venue's own materials
  photoAlt?: string;
};

export type VenueCity = {
  id: string;            // URL: /venues/<id>
  city: string;
  cityPage: string;      // id of the city page (/event-production-<id>)
  guide?: string;        // related guide id
  updated: string;
  metaDescription: string;
  intro: string;
  image: string;
  imageAlt: string;
  groups: { h: string; intro: string; venues: Venue[] }[];
  notes: { h: string; p: string }[];
  cases: string[];
  faq: Faq[];
};
