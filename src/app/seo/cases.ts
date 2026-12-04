// Search-facing details for each case: descriptive URL, page title and H1, and the service and
// city pages it belongs to. Old URLs (/cases/<id>) are 301-redirected to the new slugs in netlify.toml.
export type CaseMeta = {
  slug: string;
  title: string;      // H1 and page title (the brand is added to the title)
  service: string;    // service page id
  city: string | null;
  updated: string;
  /** complete meta description (no clipping) */
  desc?: string;
};

export const CASE_META: Record<string, CaseMeta> = {
  "great-wall-gala-beijing": { slug: "great-wall-gala-dinner-beijing", title: "Great Wall Gala Dinner for 250 Guests, Beijing", service: "gala-dinners", city: "beijing", desc: "Case study: a gala dinner for 250 guests at the foot of the Great Wall in Beijing, with marquee, stage, LED and shows set up and held within 24 hours.", updated: "2026-12-01" },
  "wild-dining-yangshuo": { slug: "outdoor-gala-dinner-yangshuo", title: "Outdoor Gala Dinner for 40 in Yangshuo's Karst Peaks", service: "gala-dinners", city: null, desc: "Case study: an outdoor gala dinner for 40 guests among Yangshuo's karst peaks, with the venue, lighting, décor and local performers created on an open lawn.", updated: "2026-12-01" },
  "gala-40-hongkong": { slug: "rooftop-gala-dinner-hong-kong", title: "Rooftop Gala Dinner for 40, Hong Kong Skyline", service: "gala-dinners", city: "shenzhen-hong-kong", desc: "Case study: a private gala dinner for 40 guests on a Hong Kong rooftop, with a cocktail reception, traditional shows and a table setting facing the skyline.", updated: "2026-12-01" },
  "gala-1000-beijing": { slug: "gala-dinner-1000-guests-beijing", title: "Themed Gala Dinner for 1,000 Guests, Beijing", service: "gala-dinners", city: "beijing", desc: "Case study: a themed gala dinner for 1,000 guests in a Beijing hotel ballroom, with red lanterns, a wide LED stage and a full evening show for every table.", updated: "2026-12-01" },
  "conference-1000-beijing": { slug: "conference-1000-delegates-beijing", title: "Corporate Conference for 1,000 Delegates, Beijing", service: "conferences", city: "beijing", desc: "Case study: a corporate conference for 1,000 delegates in Beijing, with a wide LED stage, broadcast lighting and the room turned into a gala venue overnight.", updated: "2026-12-01" },
  "conference-250-beijing": { slug: "conference-laser-show-beijing", title: "Conference for 250 with Laser Show, Beijing", service: "conferences", city: "beijing", desc: "Case study: a conference for 250 delegates in Beijing that opened with a laser show, with stage, lighting, screens and a technical team for the whole day.", updated: "2026-12-01" },
  "skyline-party-beijing": { slug: "skyline-party-beijing", title: "Rooftop Party with Skyline Views, Beijing", service: "events", city: "beijing", desc: "Case study: an evening party on a Beijing rooftop with skyline views, built around a kinetic light installation, music, lighting and a dance floor.", updated: "2026-12-01" },
  "event-80th-floor-beijing": { slug: "event-80th-floor-beijing", title: "Party for 200 on the 80th Floor, Beijing", service: "events", city: "beijing", desc: "Case study: an evening event for 200 guests on the 80th floor of a Beijing tower, with reception, entertainment and lighting that keeps the view centre stage.", updated: "2026-12-01" },
  "dinner-200-beijing": { slug: "themed-dinner-beijing", title: "Themed Corporate Dinner for 200 Guests, Beijing", service: "gala-dinners", city: "beijing", desc: "Case study: a themed corporate dinner for 200 guests in Beijing, designed around one theme from the welcome area to the table settings, stage and show.", updated: "2026-12-01" },
  "gala-400-shanghai": { slug: "gala-dinner-shanghai-exhibition-center", title: "Gala Dinner for 400 at Shanghai Exhibition Center", service: "gala-dinners", city: "shanghai", desc: "Case study: a gala dinner for 400 guests at Shanghai Exhibition Center, with candlelit long tables, chandeliers and architectural lighting in the colonnaded hall.", updated: "2026-12-01" },
  "conference-400-shanghai": { slug: "conference-1933-shanghai", title: "400-Delegate Conference at 1933 Shanghai", service: "conferences", city: "shanghai", desc: "Case study: a conference for 400 delegates at 1933 Shanghai, with the Art Deco dome lit as part of the stage and screens and sound fitted into the building.", updated: "2026-12-01" },
  "conference-100-shanghai": { slug: "partner-conference-shanghai", title: "Partner Conference for 100 Delegates, Shanghai", service: "conferences", city: "shanghai", desc: "Case study: a partner conference for 100 delegates in Shanghai, with a fully branded room: stage and screen, floor graphics, seating, print and technical support.", updated: "2026-12-01" },
  "tech-pavilion": { slug: "medical-ai-exhibition-pavilion-shanghai", title: "260 m² Medical AI Exhibition Pavilion, Shanghai", service: "exhibition-stands", city: "shanghai", desc: "Case study: the design of a 260 m² exhibition pavilion for a medical AI company in Shanghai, with demo areas, meeting zones and integrated screens.", updated: "2026-12-01" },
  "tech-lounge": { slug: "tech-lounge-exhibition-stand-beijing", title: "80 m² Tech Lounge Exhibition Stand, Beijing", service: "exhibition-stands", city: "beijing", desc: "Case study: the design of an 80 m² lounge exhibition stand for a technology company in Beijing, with brand graphics, lighting and space for client meetings.", updated: "2026-12-01" },
  "timber-booth": { slug: "machinery-exhibition-booth-shanghai", title: "50 m² Machinery Exhibition Booth, Shanghai", service: "exhibition-stands", city: "shanghai", desc: "Case study: the design of a 50 m² exhibition booth for a timber harvesting equipment brand in Shanghai, built around the product with room for demos.", updated: "2026-12-01" },
};

export const caseIdBySlug = (slug: string): string | undefined =>
  Object.keys(CASE_META).find((id) => CASE_META[id].slug === slug) ?? (CASE_META[slug] ? slug : undefined);
