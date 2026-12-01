// /event-support-china: for agencies, PCOs, DMCs and corporate event teams abroad
// who need a production team on the ground. Working as part of the agency's team confirmed by Alex (1 Dec 2026).
import type { Faq, TextBlock } from "./types";

export const SUPPORT = {
  updated: "2026-12-01",
  metaTitle: "Event Support in China for Agencies & Planners | Stagency",
  metaDescription: "Your local production team in China: venues, suppliers, permits, staging, AV and on-site crew for agencies and planners abroad. EN, RU, IT spoken.",
  h1: "Event support in China for agencies and planners",
  intro: "Your production team on the ground in China. We take on venues, suppliers, permits, staging, AV and on-site crew for agencies, PCOs, DMCs and corporate event teams abroad, and report to you in English, Russian or Italian, working as part of your agency team.",
  image: "/assets/content/crew-plating-gala-dinner.jpg",
  imageAlt: "Event crew in black plating courses for a gala dinner in a marquee kitchen",
  whoFor: [
    { h: "Event agencies", p: "You own the client and the creative. We produce it in China, to your design and your standards." },
    { h: "PCOs and association planners", p: "Conferences and congresses that need a reliable local partner for staging, AV and delegate services." },
    { h: "DMCs outside China", p: "Incentive groups heading to China that need galas, activities and shows produced on site." },
    { h: "Corporate event teams", p: "In-house planners at head office who need one accountable team in China instead of ten suppliers." },
  ],
  blocks: [
    {
      h: "What we take off your plate",
      p: [
        "Planning an event in China from abroad means working across time zones, languages, payment systems and rules you don't see at home. Suppliers quote in Chinese, venues expect a local contract, and permits depend on the city and the site. We become your team on the ground and handle all of it.",
      ],
      list: [
        "Venue scouting, site visits and contracts",
        "Supplier sourcing, quotations and contracts in China",
        "Permits and approvals for venues, performances and heritage sites",
        "Stage, set and décor production from your designs or ours",
        "Sound, lighting, LED, special effects and show control",
        "Performers, MCs, hostesses and event staff",
        "Payments to local suppliers and Chinese VAT invoices",
        "On-site production crew from set-up to load-out",
      ],
    },
    {
      h: "How we report to you",
      p: [
        "You get one producer as your contact, in your language, with your time zone in mind. Quotations are itemised line by line in USD or CNY, so you can mark them up and present them to your client. Every item goes into a production timeline with its latest start date and a tracked status, which you can share with your client or keep internal.",
        "Before the event we send 3D visuals, floor plans, technical drawings and a run of show. On site, our producer runs the crew and reports to your lead.",
      ],
    },
    {
      h: "Agency support",
      p: [
        "We work as an extension of your agency. On site, our crew represents your company and introduces itself as part of your team, so your client sees one team from start to finish. Your client relationship stays yours; we never contact your client directly unless you ask us to.",
      ],
    },
    {
      h: "Why a production team, not just a DMC",
      p: [
        "Traditional DMCs are strong on hotels, transport and sightseeing, but rarely deliver event production to an international standard. Large production companies deliver quality but come with rigid budgets and slow communication. We combine both: a production team with full DMC support from New Imagination DMC Group China, who can also arrange hotels, transfers, guides and the rest of your programme.",
      ],
    },
  ] as TextBlock[],
  cases: ["great-wall-gala-beijing", "conference-1000-beijing", "gala-1000-beijing", "wild-dining-yangshuo"],
  faq: [
    { q: "Can you work as part of our agency team?", a: "Yes. Our crew can represent your agency on site and with suppliers, and we never contact your client directly unless you ask us to." },
    { q: "Can you produce our creative design in China?", a: "Yes. Send us your designs and specifications; we source, build and run them locally, and flag anything that needs adapting to Chinese materials, venues or rules." },
    { q: "How do you price for agencies?", a: "Itemised quotations in USD or CNY, line by line, so you can add your fee and present them to your client." },
    { q: "Which languages and time zones do you cover?", a: "We work in English, Russian, Italian and Chinese, from China Standard Time (UTC+8), and schedule calls in your working hours." },
    { q: "Can you also handle hotels, transfers and excursions?", a: "Yes. As part of New Imagination DMC Group China we can run the whole programme, or only the production part if you have a DMC already." },
    { q: "Where in China do you work?", a: "Our teams are in Shanghai, Beijing, Shenzhen and Hong Kong, and we produce events wherever your programme goes in China." },
  ] as Faq[],
};
