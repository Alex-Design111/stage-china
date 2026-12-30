// Every address the site answers on, plus the title, description, structured data and last-edit
// date each one ships with. Used by the app in the browser and by the build-time prerender.
import { C, type Page } from "./content";
import { IMGS } from "./images";
import { CASE_STORIES } from "./caseStories";
import { CASE_META, caseIdBySlug } from "./seo/cases";
import { SERVICES, SERVICES_HUB, serviceById, COMMON_FAQ } from "./seo/services";
import { CITIES, cityById } from "./seo/cities";
import { SUPPORT } from "./seo/support";
import { regionalById, regionalPages } from "./seo/regional";
import { GUIDES, GUIDES_HUB, guideById } from "./seo/guides";
import { VENUE_CITIES, VENUES_HUB, venueCityById } from "./seo/venues";
import { MARKETS, marketPage, localPath, pageByKey, type Market } from "./seo/markets";
import type { LocalPage } from "./seo/local-types";
import type { Faq } from "./seo/types";

export const SITE_ORIGIN = "https://stagencychina.com";

// caseId holds the id of whatever detail page is open: a case, a service, a city or a guide
export type Route = { page: Page; caseId: string | null };

export const casePath = (id: string) => `/cases/${CASE_META[id]?.slug ?? id}`;
export const servicePath = (id: string) => `/services/${id}`;
export const cityPath = (id: string) => `/event-production-${id}`;
export const guidePath = (id: string) => regionalById(id) ? "/"+id : `/guides/${id}`;
export const SUPPORT_PATH = "/event-support-china";
export const VENUES_PATH = "/venues";
export const venuePath = (id: string) => `/venues/${id}`;
// "Event Venues in Shanghai: 17 Unique Spaces | Stagency"
export const venueTitle = (id: string) => { const v = venueCityById(id)!; return `Unique event venues in ${v.city}`; };

export function parsePath(pathname: string): Route {
  const p = pathname.replace(/\/+$/, "").replace(/\.html$/, "") || "/";
  let m = p.match(/^\/cases\/([a-z0-9-]+)$/);
  if (m) { const id = caseIdBySlug(m[1]); if (id) return { page: "case", caseId: id }; }
  if (p === "/portfolio" || p === "/cases") return { page: "portfolio", caseId: null };
  if (p === "/careers") return {page:"careers",caseId:null};
  if (p === "/team") return { page: "team", caseId: null };
  if (p === "/services") return { page: "services", caseId: null };
  m = p.match(/^\/services\/([a-z0-9-]+)$/);
  if (m && serviceById(m[1])) return { page: "service", caseId: m[1] };
  m = p.match(/^\/event-production-([a-z0-9-]+)$/);
  if (m && cityById(m[1])) return { page: "city", caseId: m[1] };
  if (regionalById(p.slice(1))) return {page:"guide",caseId:p.slice(1)};
  if (p === SUPPORT_PATH) return { page: "support", caseId: null };
  if (p === "/guides") return { page: "guides", caseId: null };
  m = p.match(/^\/guides\/([a-z0-9-]+)$/);
  if (m && guideById(m[1])) return { page: "guide", caseId: m[1] };
  if (p === VENUES_PATH) return { page: "venues", caseId: null };
  m = p.match(/^\/venues\/([a-z0-9-]+)$/);
  if (m && venueCityById(m[1])) return { page: "venue", caseId: m[1] };
  if (p === "/thank-you") return { page: "thanks", caseId: null };
  m = p.match(/^\/(ru|it)(?:\/([a-z0-9-]+(?:\/[a-z0-9-]+)?))?$/);
  if (m) {
    const id = m[2] ? `${m[1]}/${m[2]}` : m[1];
    if (marketPage(id)) return { page: "market", caseId: id };
  }
  return { page: "home", caseId: null };
}

export function routePath(r: Route): string {
  switch (r.page) {
    case "case": return r.caseId ? casePath(r.caseId) : "/portfolio";
    case "portfolio": return "/portfolio";
    case "careers": return "/careers";
    case "team": return "/team";
    case "services": return "/services";
    case "service": return r.caseId ? servicePath(r.caseId) : "/services";
    case "city": return r.caseId ? cityPath(r.caseId) : "/";
    case "support": return SUPPORT_PATH;
    case "guides": return "/guides";
    case "guide": return r.caseId ? guidePath(r.caseId) : "/guides";
    case "venues": return VENUES_PATH;
    case "venue": return r.caseId ? venuePath(r.caseId) : VENUES_PATH;
    case "thanks": return "/thank-you";
    case "market": return "/" + (r.caseId ?? "");
    default: return "/";
  }
}

export type Crumb = { name: string; path: string };
export type Seo = {
  title: string; description: string; path: string; image: string;
  updated: string;        // last real edit, used for <lastmod> in the sitemap
  noindex?: boolean;      // kept out of search results and the sitemap
  jsonLd: object[];
  lang?: string;          // <html lang>, "en" when not set
  locale?: string;        // og:locale, "en_US" when not set
  alternates?: { lang: string; path: string }[]; // hreflang links between the language versions
};

// The home page and the Russian and Italian landing pages are language versions of each other
const LANG_VERSIONS = [{ lang: "en", path: "/" }, ...MARKETS.map((m) => ({ lang: m.lang, path: m.path })), { lang: "x-default", path: "/" }];

const DEFAULT_IMAGE = `${SITE_ORIGIN}/assets/og-cover.jpg`;
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const abs = (p: string) => (p.startsWith("http") ? p : SITE_ORIGIN + p);
const clip = (s: string, n = 155) => (s.length > n + 3 ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s);

// ── Structured data ──────────────────────────────────────
const orgRef = { "@id": ORG_ID };

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "Stagency China",
  alternateName: "Stagency",
  legalName: "Stagency China by New Imagination DMC Group China",
  url: SITE_ORIGIN + "/",
  logo: SITE_ORIGIN + "/assets/stagency-logo-footer.png",
  image: DEFAULT_IMAGE,
  description: "Event production and management in China for international companies: gala dinners, conferences, events, AV and shows, with full DMC support from New Imagination DMC Group China.",
  slogan: "We stage your vision",
  email: "stagency@newimaginationdmc.com",
  telephone: "+8613074156537",
  address: { "@type": "PostalAddress", streetAddress: "Room 3422, 34th Floor, Block A, Zhongyi Building, No. 580 Nanjing West Road, Jing'an District", addressLocality: "Shanghai", addressCountry: "CN" },
  areaServed: ["China", "Shanghai", "Beijing", "Shenzhen", "Hong Kong", "Guangzhou", "Guilin"].map((name) => ({ "@type": "Place", name })),
  knowsLanguage: ["en", "ru", "it", "zh"],
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: "stagency@newimaginationdmc.com", telephone: "+8613074156537", availableLanguage: ["English", "Russian", "Italian", "Chinese"] }],
  parentOrganization: { "@type": "Organization", name: "New Imagination DMC Group China", url: "https://www.newimaginationdmc.com" },
  sameAs: [
    "https://www.instagram.com/stagencychina/",
    "https://www.linkedin.com/company/stagencychina/",
    "https://clutch.co/profile/stagency-china",
    "https://www.sortlist.com/agency/stagency-china",
    "https://www.evintra.com/profile/22279/stagency-china-22279/33991/china",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Event production services in China",
    itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.h1, url: SITE_ORIGIN + servicePath(s.id) } })),
  },
};

const WEBSITE = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_ORIGIN}/#website`, name: "Stagency China", alternateName: "Stagency", url: SITE_ORIGIN + "/", publisher: orgRef, inLanguage: ["en", "ru", "it"] };

function breadcrumbs(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE_ORIGIN + c.path })),
  };
}

function faqPage(faq: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

// Crumb trail shown on the page (and in BreadcrumbList); home is added automatically
export function crumbsFor(r: Route): Crumb[] {
  switch (r.page) {
    case "case": {
      const id = r.caseId!;
      return [{ name: "Cases", path: "/portfolio" }, { name: CASE_META[id]?.title ?? id, path: casePath(id) }];
    }
    case "portfolio": return [{ name: "Cases", path: "/portfolio" }];
    case "careers": return [{name:"Careers",path:"/careers"}];
    case "team": return [{ name: "Team", path: "/team" }];
    case "services": return [{ name: "Services", path: "/services" }];
    case "service": { const s = serviceById(r.caseId!)!; return [{ name: "Services", path: "/services" }, { name: s.name, path: servicePath(s.id) }]; }
    case "city": { const c = cityById(r.caseId!)!; return [{ name: `Event production in ${c.name}`, path: cityPath(c.id) }]; }
    case "support": return [{ name: "Event support in China", path: SUPPORT_PATH }];
    case "guides": return [{ name: "Guides", path: "/guides" }];
    case "guide": { const regional = regionalById(r.caseId!); if (regional) return [{name:"Services",path:"/services"},{name:regional.title,path:guidePath(regional.id)}]; const g = guideById(r.caseId!)!; return [{ name: "Guides", path: "/guides" }, { name: g.title, path: guidePath(g.id) }]; }
    case "venues": return [{ name: "Venues", path: VENUES_PATH }];
    case "venue": { const v = venueCityById(r.caseId!)!; return [{ name: "Venues", path: VENUES_PATH }, { name: `Event venues in ${v.city}`, path: venuePath(v.id) }]; }
    default: return [];
  }
}

// The same content in English, Russian and Italian: hreflang links, x-default = English when it exists
function alternatesFor(key: string, en?: string): { lang: string; path: string }[] {
  const list: { lang: string; path: string }[] = [];
  if (en) list.push({ lang: "en", path: en });
  for (const mk of MARKETS) { const lp = pageByKey(mk, key); if (lp) list.push({ lang: mk.lang, path: localPath(mk, lp) }); }
  if (en) list.push({ lang: "x-default", path: en });
  return list.length > 1 ? list : [];
}

// Pages under /ru/… and /it/…
function localSeo(mk: Market, lp: LocalPage): Seo {
  const path = localPath(mk, lp);
  const section = lp.key === "page:about" ? [mk.nav.about, "about"] : { service: [mk.ui.services, "services"], city: [mk.ui.cities, "cities"], guide: [mk.ui.guides, "guides"], case: [mk.ui.cases, "cases"], venues: [mk.ui.cities, "cities"] }[lp.kind];
  const crumbs = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { name: mk.ui.home, item: SITE_ORIGIN + mk.path },
      { name: section[0], item: `${SITE_ORIGIN}${mk.path}#${section[1]}` },
      { name: lp.nav, item: SITE_ORIGIN + path },
    ].map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
  };
  const webPage = {
    "@context": "https://schema.org", "@type": "WebPage", url: SITE_ORIGIN + path, name: lp.metaTitle, description: lp.metaDescription,
    inLanguage: mk.lang, isPartOf: { "@id": `${SITE_ORIGIN}/#website` }, publisher: orgRef, dateModified: lp.updated,
  };
  const ld: object[] = [webPage, crumbs];
  if (lp.kind === "service" || lp.kind === "city") {
    ld.push({
      "@context": "https://schema.org", "@type": "Service", name: lp.h1, description: lp.metaDescription, url: SITE_ORIGIN + path,
      provider: orgRef, image: abs(lp.image), areaServed: lp.kind === "city" ? { "@type": "City", name: lp.nav } : { "@type": "Country", name: "China" },
    });
  }
  if (lp.key === "page:about") {
    ld.push({ "@context": "https://schema.org", "@type": "AboutPage", name: lp.h1, description: lp.metaDescription, inLanguage: mk.lang, url: SITE_ORIGIN + path, mainEntity: orgRef });
  } else if (lp.kind === "guide") {
    ld.push({
      "@context": "https://schema.org", "@type": "Article", headline: lp.h1, description: lp.metaDescription, inLanguage: mk.lang,
      image: [abs(lp.image)], datePublished: lp.updated, dateModified: lp.updated, author: orgRef, publisher: orgRef, mainEntityOfPage: SITE_ORIGIN + path,
    });
  }
  if (lp.kind === "case") {
    const project = IMGS.getProject(lp.caseId!);
    ld.push({
      "@context": "https://schema.org", "@type": "CreativeWork", name: lp.h1, description: lp.metaDescription, inLanguage: mk.lang,
      url: SITE_ORIGIN + path, creator: orgRef, image: (project?.gallery ?? [lp.image]).slice(0, 6).map(abs),
    });
  }
  if (lp.kind === "venues" && lp.groups) {
    const all = lp.groups.flatMap((g) => g.venues);
    ld.push({
      "@context": "https://schema.org", "@type": "ItemList", name: lp.h1, inLanguage: mk.lang, numberOfItems: all.length,
      itemListElement: all.map((x, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: x.name, ...(x.zh ? { alternateName: x.zh } : {}), description: x.about, ...(x.photo ? { image: abs(x.photo) } : {}), address: { "@type": "PostalAddress", addressCountry: "CN" } } })),
    });
  }
  if (lp.faq?.length) ld.push(faqPage(lp.faq));
  return {
    title: lp.metaTitle, description: lp.metaDescription, path, image: abs(lp.image), updated: lp.updated,
    lang: mk.htmlLang, locale: mk.locale, alternates: alternatesFor(lp.key, lp.en), jsonLd: ld,
  };
}

// English pages that also exist in Russian and Italian get hreflang links to them
const KEY_BY_EN: Record<string, string> = {};
for (const mk of MARKETS) for (const lp of mk.pages) if (lp.en) KEY_BY_EN[lp.en] = lp.key;

export function seoFor(r: Route): Seo {
  const s = seoForBase(r);
  if (!s.alternates && KEY_BY_EN[s.path]) s.alternates = alternatesFor(KEY_BY_EN[s.path], s.path);
  return s;
}

function seoForBase(r: Route): Seo {
  const crumbs = crumbsFor(r);
  const bc = crumbs.length ? [breadcrumbs(crumbs)] : [];
  switch (r.page) {
    case "case": {
      const id = r.caseId!;
      const item = C.cases.items.find((i) => i.id === id)!;
      const meta = CASE_META[id];
      const story = CASE_STORIES[id];
      const project = IMGS.getProject(id);
      const lead = story?.brief ?? (story ? story.overview.join(" ") : `${item.title}, ${item.sub}.`);
      const year = item.sub.match(/\b(20\d\d)\b/)?.[1];
      const city = item.sub.split(",")[0].trim();
      const work: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: meta.title,
        description: clip(story ? story.overview.join(" ") : lead, 300),
        url: SITE_ORIGIN + casePath(id),
        image: (project?.gallery ?? []).slice(0, 6).map(abs),
        dateCreated: year,
        locationCreated: { "@type": "Place", name: city, address: { "@type": "PostalAddress", addressLocality: city, addressCountry: city === "Hong Kong" ? "HK" : "CN" } },
        creator: orgRef,
        genre: story?.format,
      };
      if (project?.video) {
        work.video = {
          "@type": "VideoObject",
          name: `${meta.title}: event video`,
          description: `Highlights of the ${story?.format?.toLowerCase() ?? "event"} produced by Stagency China: ${item.sub}.`,
          thumbnailUrl: abs(project.poster ?? project.preview),
          contentUrl: abs(project.video),
          uploadDate: `${meta.updated}T12:00:00+08:00`,
        };
      }
      return {
        title: `${meta.title} | Stagency`,
        description: meta.desc ?? clip(lead),
        path: casePath(id),
        image: project?.preview ? abs(project.preview) : DEFAULT_IMAGE,
        updated: meta.updated,
        jsonLd: [work, ...bc],
      };
    }
    case "portfolio":
      return {
        title: "Event Cases in China: Gala Dinners & Conferences | Stagency",
        description: "Gala dinners, conferences and events we produced in Beijing, Shanghai, Shenzhen–Hong Kong and Yangshuo for international companies.",
        path: "/portfolio", image: DEFAULT_IMAGE, updated: "2026-12-01", jsonLd: bc,
      };
    case "careers":
      return {title:"Event Production Careers in China | Stagency China", description:"Explore event coordinator, manager, planner, producer, AV technician and 3D design roles in Shanghai and across China.",path:"/careers",image:abs("/assets/content/crew-building-gala-set.jpg"),updated:"2026-12-30",jsonLd:bc};
    case "team": {
      const people = C.team.leaders.map((l) => ({
        "@context": "https://schema.org", "@type": "Person", name: l.name, jobTitle: l.role, image: abs(l.photo), worksFor: orgRef,
        ...(l.name === "Dustin Chan" ? { affiliation: { "@type": "Organization", name: "New Imagination DMC China", url: "https://www.newimaginationdmc.com" } } : {}),
      }));
      return {
        title: "Our Event Agency Team in China | Stagency China",
        description: "Meet the Stagency China team: event producers, designers and project managers in Shanghai, Beijing, Shenzhen and Hong Kong, backed by New Imagination DMC.",
        path: "/team", image: DEFAULT_IMAGE, updated: "2026-12-01", jsonLd: [...people, ...bc],
      };
    }
    case "services":
      return {
        title: SERVICES_HUB.metaTitle, description: SERVICES_HUB.metaDescription, path: "/services",
        image: abs(SERVICES_HUB.image), updated: SERVICES_HUB.updated, jsonLd: bc,
      };
    case "service": {
      const s = serviceById(r.caseId!)!;
      const service = {
        "@context": "https://schema.org", "@type": "Service", name: s.h1, serviceType: s.name, description: s.metaDescription,
        url: SITE_ORIGIN + servicePath(s.id), provider: orgRef, image: abs(s.image),
        areaServed: s.cities.map((id) => ({ "@type": "City", name: cityById(id)!.name })),
      };
      return {
        title: s.metaTitle, description: s.metaDescription, path: servicePath(s.id), image: abs(s.image), updated: s.updated,
        jsonLd: [service, faqPage(s.faq), ...bc],
      };
    }
    case "city": {
      const c = cityById(r.caseId!)!;
      const service = {
        "@context": "https://schema.org", "@type": "Service", name: c.h1, serviceType: "Event production", description: c.metaDescription,
        url: SITE_ORIGIN + cityPath(c.id), provider: orgRef, areaServed: { "@type": "City", name: c.name }, image: abs(c.image),
      };
      return { title: c.metaTitle, description: c.metaDescription, path: cityPath(c.id), image: abs(c.image), updated: c.updated, jsonLd: [service, faqPage(c.faq), ...bc] };
    }
    case "support": {
      const service = {
        "@context": "https://schema.org", "@type": "Service", name: SUPPORT.h1, serviceType: "Event support", description: SUPPORT.metaDescription,
        url: SITE_ORIGIN + SUPPORT_PATH, provider: orgRef, areaServed: { "@type": "Country", name: "China" },
        audience: { "@type": "BusinessAudience", audienceType: "Event agencies, PCOs, DMCs and corporate event planners" },
      };
      return { title: SUPPORT.metaTitle, description: SUPPORT.metaDescription, path: SUPPORT_PATH, image: abs(SUPPORT.image), updated: SUPPORT.updated, jsonLd: [service, faqPage(SUPPORT.faq), ...bc] };
    }
    case "guides":
      return { title: GUIDES_HUB.metaTitle, description: GUIDES_HUB.metaDescription, path: "/guides", image: DEFAULT_IMAGE, updated: GUIDES_HUB.updated, jsonLd: bc };
    case "guide": {
      const region = regionalById(r.caseId!);
      if(region) return {title:region.metaTitle,description:region.metaDescription,path:guidePath(region.id),image:abs(region.image),updated:region.updated,jsonLd:bc};
      const g = guideById(r.caseId!)!;
      const article = {
        "@context": "https://schema.org", "@type": "Article", headline: g.h1, description: g.metaDescription, image: [abs(g.image)],
        datePublished: g.published, dateModified: g.updated, author: orgRef, publisher: orgRef,
        mainEntityOfPage: SITE_ORIGIN + guidePath(g.id), inLanguage: "en",
      };
      return { title: g.metaTitle, description: g.metaDescription, path: guidePath(g.id), image: abs(g.image), updated: g.updated, jsonLd: [article, ...bc] };
    }
    case "market": {
      const found = marketPage(r.caseId!)!;
      if (found.page) return localSeo(found.m, found.page);
      const mk = found.m;
      const webPage = {
        "@context": "https://schema.org", "@type": "WebPage", url: SITE_ORIGIN + mk.path, name: mk.metaTitle, description: mk.metaDescription,
        inLanguage: mk.lang, isPartOf: { "@id": `${SITE_ORIGIN}/#website` }, about: orgRef, publisher: orgRef, dateModified: mk.updated,
      };
      return {
        title: mk.metaTitle, description: mk.metaDescription, path: mk.path, image: DEFAULT_IMAGE, updated: mk.updated,
        lang: mk.htmlLang, locale: mk.locale, alternates: LANG_VERSIONS, jsonLd: [webPage, faqPage(mk.faq)],
      };
    }
    case "venues": {
      const list = {
        "@context": "https://schema.org", "@type": "CollectionPage", name: VENUES_HUB.h1, description: VENUES_HUB.metaDescription, url: SITE_ORIGIN + VENUES_PATH,
        hasPart: VENUE_CITIES.map((v) => ({ "@type": "WebPage", name: `Event venues in ${v.city}`, url: SITE_ORIGIN + venuePath(v.id) })),
      };
      return { title: VENUES_HUB.metaTitle, description: VENUES_HUB.metaDescription, path: VENUES_PATH, image: abs(VENUES_HUB.image), updated: VENUES_HUB.updated, jsonLd: [list, ...bc] };
    }
    case "venue": {
      const v = venueCityById(r.caseId!)!;
      const all = v.groups.flatMap((g) => g.venues);
      const country = v.city === "Hong Kong" ? "HK" : "CN";
      const list = {
        "@context": "https://schema.org", "@type": "ItemList", name: `Event venues in ${v.city}`, numberOfItems: all.length,
        itemListElement: all.map((x, i) => ({
          "@type": "ListItem", position: i + 1,
          item: { "@type": "Place", name: x.name, ...(x.zh ? { alternateName: x.zh } : {}), description: x.about, ...(x.photo ? { image: abs(x.photo) } : {}),
            address: { "@type": "PostalAddress", addressLocality: v.city, addressCountry: country } },
        })),
      };
      return { title: `${all.length} Event Venues in ${v.city} for Corporate Events | Stagency`, description: v.metaDescription, path: venuePath(v.id), image: abs(v.image), updated: v.updated, jsonLd: [list, faqPage(v.faq), ...bc] };
    }
    case "thanks":
      return {
        title: "Thank You | Stagency China", description: "Your brief is with us. We'll contact you soon.",
        path: "/thank-you", image: DEFAULT_IMAGE, updated: "2026-12-01", noindex: true, jsonLd: [],
      };
    default:
      return {
        title: "Stagency China | Full-Service Event Agency in China",
        description: "Stagency China produces corporate events, conferences and product launches and builds exhibition stands in Shanghai, Beijing, Shenzhen and Hong Kong.",
        path: "/", image: DEFAULT_IMAGE, updated: "2026-12-30", alternates: LANG_VERSIONS,
        jsonLd: [ORGANIZATION, WEBSITE, faqPage(C.homeSeo.faq)],
      };
  }
}

// Every page except home carries a pointer to the organisation, so engines tie them together
export function jsonLdFor(r: Route): object[] {
  const s = seoFor(r);
  if (r.page === "home" || r.page === "market") return s.jsonLd;
  return [{ "@context": "https://schema.org", "@type": "WebPage", url: SITE_ORIGIN + s.path, name: s.title, isPartOf: { "@id": `${SITE_ORIGIN}/#website` }, publisher: orgRef, dateModified: s.updated }, ...s.jsonLd];
}

// All pages the build writes out as finished HTML
export const ALL_ROUTES: Route[] = [
  { page: "home", caseId: null },
  { page: "portfolio", caseId: null },
  { page: "careers", caseId: null },
  { page: "team", caseId: null },
  { page: "services", caseId: null },
  ...SERVICES.map((s) => ({ page: "service" as Page, caseId: s.id })),
  ...CITIES.map((c) => ({ page: "city" as Page, caseId: c.id })),
  { page: "support", caseId: null },
  { page: "guides", caseId: null },
  ...[...GUIDES,...regionalPages].map((g) => ({ page: "guide" as Page, caseId: g.id })),
  { page: "venues", caseId: null },
  ...VENUE_CITIES.map((v) => ({ page: "venue" as Page, caseId: v.id })),
  ...C.cases.items.map((i) => ({ page: "case" as Page, caseId: i.id })),
  ...MARKETS.flatMap((m) => [{ page: "market" as Page, caseId: m.lang }, ...m.pages.map((lp) => ({ page: "market" as Page, caseId: `${m.lang}/${lp.slug}` }))]),
  { page: "thanks", caseId: null },
];

export { COMMON_FAQ };
