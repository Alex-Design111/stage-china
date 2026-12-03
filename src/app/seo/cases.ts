// Search-facing details for each case: descriptive URL, page title and H1, and the service and
// city pages it belongs to. Old URLs (/cases/<id>) are 301-redirected to the new slugs in netlify.toml.
export type CaseMeta = {
  slug: string;
  title: string;      // H1 and page title (the brand is added to the title)
  service: string;    // service page id
  city: string | null;
  updated: string;
};

export const CASE_META: Record<string, CaseMeta> = {
  "great-wall-gala-beijing": { slug: "great-wall-gala-dinner-beijing", title: "Great Wall Gala Dinner for 250 Guests, Beijing", service: "gala-dinners", city: "beijing", updated: "2026-12-01" },
  "wild-dining-yangshuo": { slug: "outdoor-gala-dinner-yangshuo", title: "Outdoor Gala Dinner for 40 in Yangshuo's Karst Peaks", service: "gala-dinners", city: null, updated: "2026-12-01" },
  "gala-40-hongkong": { slug: "rooftop-gala-dinner-hong-kong", title: "Rooftop Gala Dinner for 40, Hong Kong Skyline", service: "gala-dinners", city: "shenzhen-hong-kong", updated: "2026-12-01" },
  "gala-1000-beijing": { slug: "gala-dinner-1000-guests-beijing", title: "Themed Gala Dinner for 1,000 Guests, Beijing", service: "gala-dinners", city: "beijing", updated: "2026-12-01" },
  "conference-1000-beijing": { slug: "conference-1000-delegates-beijing", title: "Corporate Conference for 1,000 Delegates, Beijing", service: "conferences", city: "beijing", updated: "2026-12-01" },
  "conference-250-beijing": { slug: "conference-laser-show-beijing", title: "Conference for 250 with Laser Show, Beijing", service: "conferences", city: "beijing", updated: "2026-12-01" },
  "skyline-party-beijing": { slug: "skyline-party-beijing", title: "Rooftop Party with Skyline Views, Beijing", service: "events", city: "beijing", updated: "2026-12-01" },
  "event-80th-floor-beijing": { slug: "event-80th-floor-beijing", title: "Party for 200 on the 80th Floor, Beijing", service: "events", city: "beijing", updated: "2026-12-01" },
  "dinner-200-beijing": { slug: "themed-dinner-beijing", title: "Themed Corporate Dinner for 200 Guests, Beijing", service: "gala-dinners", city: "beijing", updated: "2026-12-01" },
  "gala-400-shanghai": { slug: "gala-dinner-shanghai-exhibition-center", title: "Gala Dinner for 400 at Shanghai Exhibition Center", service: "gala-dinners", city: "shanghai", updated: "2026-12-01" },
  "conference-400-shanghai": { slug: "conference-1933-shanghai", title: "400-Delegate Conference at 1933 Shanghai", service: "conferences", city: "shanghai", updated: "2026-12-01" },
  "conference-100-shanghai": { slug: "partner-conference-shanghai", title: "Partner Conference for 100 Delegates, Shanghai", service: "conferences", city: "shanghai", updated: "2026-12-01" },
  "tech-pavilion": { slug: "medical-ai-exhibition-pavilion-shanghai", title: "260 m² Medical AI Exhibition Pavilion, Shanghai", service: "exhibition-stands", city: "shanghai", updated: "2026-12-01" },
  "tech-lounge": { slug: "tech-lounge-exhibition-stand-beijing", title: "80 m² Tech Lounge Exhibition Stand, Beijing", service: "exhibition-stands", city: "beijing", updated: "2026-12-01" },
  "timber-booth": { slug: "machinery-exhibition-booth-shanghai", title: "50 m² Machinery Exhibition Booth, Shanghai", service: "exhibition-stands", city: "shanghai", updated: "2026-12-01" },
};

export const caseIdBySlug = (slug: string): string | undefined =>
  Object.keys(CASE_META).find((id) => CASE_META[id].slug === slug) ?? (CASE_META[slug] ? slug : undefined);
