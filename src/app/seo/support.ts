// /event-support-china: for agencies, PCOs, DMCs, corporate event teams and private clients abroad.
// Wording rules from Alex (1 Dec 2026): show our independence (a production partner, never "part of your team"),
// no time-zone or interpreter promises, no fapiao/currency detail beyond accepting payments from abroad.
import type { Faq, TextBlock } from "./types";

export const SUPPORT = {
  updated: "2026-12-27",
  metaTitle: "Event Production Partner in China for Agencies | Stagency China",
  metaDescription: "Your production partner in China: venues, suppliers, permits, staging, AV and on-site crew for agencies, planners and private clients abroad. EN, RU, IT spoken.",
  h1: "Your Local Event Production Partner in China",
  intro: "Bring us a client brief or a finished design. Your agency keeps the client relationship while our team sources venues, coordinates local suppliers and runs production on site. One producer reports to you in English, Russian or Italian.",
  image: "/assets/content/great-wall-gala-setup-aerial.jpg",
  imageAlt: "Our crew in black preparing a gala dinner set with dragon stage décor at the Great Wall",
  whoFor: [
    { h: "Event agencies", p: "You own the client and the creative. We produce it in China, to your design and your standards." },
    { h: "PCOs and association planners", p: "Conferences and congresses that need a reliable local partner for staging, AV and delegate services." },
    { h: "DMCs outside China", p: "Incentive groups heading to China that need galas, activities and shows produced on site." },
    { h: "Corporate event teams", p: "In-house planners at head office who need one accountable partner in China instead of ten suppliers." },
    { h: "Private clients", p: "Individuals and families planning a private celebration or event in China, produced to the same standard." },
  ],
  blocks: [
    {
      h: "What we take off your plate",
      p: [
        "Planning an event in China from abroad means new languages, payment systems and local rules. Suppliers often work in Chinese, venues expect a local contract, and permits depend on the city and the site. We handle all of it in China.",
      ],
      list: [
        "Venue scouting, site visits and contracts",
        "Supplier sourcing and contracts in China",
        "Permits and approvals for venues, performances and heritage sites",
        "Stage, set and décor production from your designs or ours",
        "Sound, lighting, LED, special effects and show control",
        "Performers, MCs, hostesses and event staff",
        "Payments to local suppliers",
        "On-site production crew from set-up to load-out",
      ],
    },
    {
      h: "One producer",
      p: ["One contact runs your project and reports to you in English, Russian or Italian, from the first call to load-out."],
    },
    {
      h: "Production schedule",
      p: ["Your producer shares a timeline for design approvals, fabrication, installation and rehearsals."],
    },
    {
      h: "Our own team on the ground",
      p: ["Producers and technicians in Shanghai, Beijing, Shenzhen and Hong Kong, with interpreters and on-site technical support."],
    },
    {
      h: "Production plus DMC",
      p: ["Backed by New Imagination DMC Group China for hotels, transfers, guides and the rest of your programme."],
    },
  ] as TextBlock[],
  cases: ["great-wall-gala-beijing", "conference-1000-beijing", "gala-1000-beijing", "wild-dining-yangshuo"],
  faq: [
    {q:"Can you help with a pitch from Singapore?",a:"Send your presentation deadline, guest count, city and the elements you need costed. Tell us which numbers are for comparison and which need supplier confirmation."},
    {q:"Who handles client calls and white-label production?",a:"Your agency leads the client relationship. Before the first call, agree who will present, whose branding to use and how to share supplier documents."},
    {q:"How do we review a venue from Europe or the US?",a:"Send your event planner’s requirements for room dimensions, load-in, sightlines and power. Ask about a video walkthrough and agree what needs checking before you approve the venue."},
    {q:"How should we handle changes across several cities?",a:"Give each revision a date and name an approver. We can identify which suppliers and rehearsal times a change affects in each city."},
    { q: "Do you work with agencies?", a: "Yes. Many of our projects come from agencies and planners abroad. We work to your brief, and keep you informed at every step." },
    { q: "Can you produce our creative design in China?", a: "Yes. Send us your designs and specifications; we source, build and run them locally, and flag anything that needs adapting to Chinese materials, venues or rules." },

    { q: "Which languages do you work in?", a: "English, Russian, Italian and Chinese." },
    { q: "Do you work with private clients?", a: "Yes. Individuals and families planning a private celebration or event in China get the same team and production standard as our corporate clients." },
    { q: "Can you also handle hotels, transfers and excursions?", a: "Yes. As part of New Imagination DMC Group China we can run the whole programme, or only the production part if you have a DMC already." },
    { q: "Where in China do you work?", a: "Our teams are in Shanghai, Beijing, Shenzhen and Hong Kong, and we produce events wherever your programme goes in China." },
  ] as Faq[],
};
