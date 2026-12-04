// Pages under /ru/… and /it/…: services, cities, guides and case studies in the visitor's language.
import type { Faq } from "./types";

import type { Venue } from "./types";

export type LocalBlock = { h: string; p: string[]; list?: string[] };

export type LocalPage = {
  kind: "service" | "city" | "guide" | "case" | "venues";
  slug: string;            // address after /ru/ or /it/ (may contain one "/")
  key: string;             // the same page in the other languages: "svc:gala-dinners", "city:beijing", "case:…", "guide:…"
  en?: string;             // the English page with the same content, for hreflang
  nav: string;             // short name for cards and breadcrumbs
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  blocks: LocalBlock[];
  list?: { title: string; intro?: string; items: string[] };
  cases?: string[];        // case ids; the localized case page is used when there is one
  faq?: Faq[];
  facts?: { label: string; value: string }[]; // case pages
  caseId?: string;         // case pages: which gallery to show
  groups?: { h: string; intro: string; venues: Venue[] }[]; // venue pages: one screen per group
  updated: string;
};

// Interface words used by the local pages
export type LocalUi = {
  home: string; services: string; cities: string; guides: string; cases: string;
  related: string; faq: string; updated: string; gallery: string; brief: string; challenge: string; built: string;
  moreCases: string; read: string; allCases: string; guidesTitle: string; guidesIntro: string; more: string;
  contactTitle: string; contacts: { name: string; role: string; photo: string }[];
  expect: string; aboutCity: string; moreServices: string; otherCities: string; story: string; handleIntro: string;
};
