// City pages: /event-production-<id>. Teams come from the team page; cases from the portfolio.
import type { CityPage } from "./types";

const IMG = "/assets/projects/";

export const CITIES: CityPage[] = [
  {
    id: "shanghai",
    name: "Shanghai",
    updated: "2026-12-27",
    metaTitle: "Event Agency in Shanghai | Management & Production | Stagency",
    metaDescription: "Event agency in Shanghai for international companies: event production with venues, staging, AV, décor and on-site crew, run by our Jing'an office.",
    h1: "Event agency in Shanghai",
    intro: "Our Shanghai event planners and production crew in Jing’an organise conferences, product launches and gala dinners in Shanghai. We check venue access, stage layouts and AV requirements before you commit to a space, then coordinate suppliers, rehearsals and the event itself.",
    image: IMG + "gala-400-shanghai-3.jpg",
    imageAlt: "Shanghai Exhibition Center lit in red for a 400-guest gala evening",
    officeId: "shanghai",
    blocks: [
      {
        h: "Our home city",
        p: [
          "Shanghai is where Stagency China is based. Our main office on Nanjing West Road is home to the project managers, designers and procurement team who lead events in Shanghai and East China, and who know the city's venues, suppliers and rules first-hand.",
          "Shanghai suits almost any format: conferences in historic and modern venues, gala dinners in grand halls and hotel ballrooms, product launches in art spaces and parties with views over the Bund. It is also the gateway to Hangzhou, Suzhou and the rest of the Yangtze River Delta for incentive programmes.",
        ],
      },
      {
        h: "What we produce in Shanghai",
        p: [
          "Our Shanghai cases include a conference for 400 delegates at 1933 Shanghai, where we lit the venue's concrete dome as part of the stage design, a gala dinner for 400 guests at the Shanghai Exhibition Center and a fully branded partner conference for 100 delegates. We also design exhibition stands for the city's trade fairs.",
        ],
      },
    ],
    venues: [
      { name: "1933 Shanghai", note: "A 1930s Art Deco landmark with a concrete atrium and dome; striking for conferences and launches." },
      { name: "Shanghai Exhibition Center", note: "A grand landmark hall in Jing'an; we produced a 400-guest gala here." },
      { name: "The Bund and its heritage buildings", note: "Historic banks, hotels and rooftops facing the Pudong skyline." },
      { name: "West Bund art spaces", note: "Former industrial buildings and galleries along the river for launches and receptions." },
      { name: "Hotel ballrooms in Puxi and Pudong", note: "Weather-proof, flexible spaces for large galas and plenaries." },
      { name: "Exhibition centres", note: "For trade-fair stands and the receptions around them." },
    ],
    notes: [
      { h: "Best months", p: "April to May and October to November are the most comfortable. June to early July brings the plum-rain season, and summer is hot and humid with occasional typhoons." },
      { h: "Busy dates", p: "Hotels fill up quickly during major trade fairs, such as the China International Import Expo every November, and around national holidays." },
      { h: "Lead times", p: "Three to six months for large galas and conferences; popular venues for autumn dates often book well ahead." },
      { h: "Permits", p: "Events open to the public with 1,000 or more participants need police approval. Private corporate events usually fall outside these rules, but venues may still ask for a safety plan, and outdoor or heritage sites have their own approvals." },
    ],
    cases: ["conference-400-shanghai", "gala-400-shanghai", "conference-100-shanghai", "tech-pavilion", "timber-booth"],
    services: ["launch-events", "conferences", "gala-dinners", "events", "exhibition-stands"],
    faq: [
      { q: "Where is your Shanghai office?", a: "Room 3422, 34th Floor, Block A, Zhongyi Building, 580 Nanjing West Road, Jing'an District, Shanghai." },
      { q: "Can you organise events outside Shanghai, in Hangzhou or Suzhou?", a: "Yes. Our Shanghai team covers East China, and New Imagination DMC arranges transport and hotels for programmes across the region." },
      { q: "Can you help us choose a venue in Shanghai?", a: "Yes. Tell us your guest numbers, format and dates, and we'll shortlist venues with honest notes on what each one involves." },
      { q: "Do you speak our language?", a: "Our team works in English, Russian, Italian and Chinese." },
    ],
  },
  {
    id: "beijing",
    name: "Beijing",
    updated: "2026-12-03",
    metaTitle: "Event Agency in Beijing: Production & Management | Stagency",
    metaDescription: "Event agency in Beijing for international companies, from hotel ballrooms to the Great Wall: venues, permits, staging, AV and shows.",
    h1: "Event agency in Beijing",
    intro: "Event production and management in Beijing for international companies, from hotel ballrooms and skyline rooftops to the Great Wall. Our Beijing team handles venues, permits, staging, AV, shows and logistics across North China.",
    image: IMG + "great-wall-gala-beijing-1.jpg",
    imageAlt: "Stage with golden dragons set up at a Great Wall gate tower for a 250-guest gala dinner",
    officeId: "beijing",
    blocks: [
      {
        h: "From city ballrooms to the Great Wall",
        p: [
          "Beijing is where most of our largest events have taken place. Our team in the capital covers project management, tech and AV, event design, logistics and procurement, and works with venues ranging from five-star hotels in the CBD to heritage sites outside the city.",
          "The city rewards ambitious ideas: a gala at the Great Wall, a party on the 80th floor, a conference opened by a laser show. It also has its own rules, with tighter security around state events and careful approvals for heritage sites, which our team plans for from the start.",
        ],
      },
      {
        h: "What we produce in Beijing",
        p: [
          "Our Beijing cases include a private gala dinner for 250 guests at the foot of a Great Wall gate tower, a themed gala dinner for 1,000 guests and a conference for 1,000 delegates, a conference for 250 with a laser-show opening, an evening for 200 guests on the 80th floor of a city tower, a rooftop party with a kinetic light installation and a themed dinner for 200.",
        ],
      },
    ],
    venues: [
      { name: "The Great Wall", note: "Selected sections and venues allow private events with the right approvals; unforgettable for galas." },
      { name: "CBD hotel ballrooms", note: "Large, flexible spaces for 1,000-guest galas and plenary sessions." },
      { name: "High-rise lounges and rooftops", note: "Skyline views for receptions and parties of up to a few hundred guests." },
      { name: "Art districts", note: "Converted factories and galleries, such as the 798 Art District, for launches and creative events." },
      { name: "Historic courtyards and restaurants", note: "Intimate dinners and cultural evenings in traditional settings." },
    ],
    notes: [
      { h: "Best months", p: "May to June and September to October. Winters are cold and dry, spring can be windy and dusty, and July to August is hot with heavy rain." },
      { h: "Busy dates", p: "Avoid National Day Golden Week in early October. Security tightens around major state events, which can affect deliveries, drones and approvals." },
      { h: "Heritage sites", p: "Events at the Great Wall and other heritage sites need approval from the site management and relevant authorities, with strict rules on build, noise and timing. Start early." },
      { h: "Lead times", p: "Three to six months for large galas and conferences; longer for heritage venues." },
    ],
    cases: ["great-wall-gala-beijing", "gala-1000-beijing", "conference-1000-beijing", "conference-250-beijing", "event-80th-floor-beijing", "skyline-party-beijing", "dinner-200-beijing", "tech-lounge"],
    services: ["launch-events", "gala-dinners", "conferences", "events", "av-technical", "shows-entertainment"],
    faq: [
      { q: "Can we hold a private event at the Great Wall?", a: "Yes, at selected sections and venues that allow private events, with approvals from the site and the authorities. We've produced a 250-guest gala at the foot of a gate tower." },
      { q: "Do you have a team in Beijing?", a: "Yes. Our Beijing team covers project management, tech and AV, event design, logistics and procurement for North China." },
      { q: "Can you handle events for 1,000 guests in Beijing?", a: "Yes. Our Beijing cases include a gala dinner for 1,000 guests and a conference for 1,000 delegates." },
      { q: "Do you speak our language?", a: "Our team works in English, Russian, Italian and Chinese." },
    ],
  },
  {
    id: "shenzhen-hong-kong",
    name: "Shenzhen & Hong Kong",
    updated: "2026-12-03",
    metaTitle: "Event Agency in Shenzhen & Hong Kong | Stagency China",
    metaDescription: "Event agency in Shenzhen, Hong Kong and the Greater Bay Area: dinners, launches and conferences, run by our Shenzhen and Hong Kong team.",
    h1: "Event agency in Shenzhen and Hong Kong",
    intro: "Event production in Shenzhen, Hong Kong and the Greater Bay Area, run by our Shenzhen and Hong Kong team, with local staff who speak Cantonese. Rooftop dinners, launches, conferences and incentive evenings, with the same production standard as our events in Shanghai and Beijing.",
    image: IMG + "gala-40-hongkong-2.jpg",
    imageAlt: "Dinner tables laid in front of floor-to-ceiling windows overlooking Victoria Harbour at night",
    officeId: "southern-china",
    blocks: [
      {
        h: "One team for Shenzhen, Hong Kong and the Greater Bay Area",
        p: [
          "Our Shenzhen and Hong Kong team works from both cities and covers the whole Greater Bay Area, including Macau and Guangzhou. They handle project management, event design, production and logistics, and know how to move people, equipment and suppliers across the border between the two cities. Local team members speak Cantonese, so working with venues, suppliers and crews in the region is faster and more efficient.",
          "Shenzhen and Hong Kong work best together: Hong Kong for high-end evenings on rooftops, in private dining rooms and on harbour cruises; Shenzhen for modern venues, technology showrooms, factory visits and large conferences.",
        ],
      },
      {
        h: "What we produce in Shenzhen and Hong Kong",
        p: [
          "In 2026 we produced a high-end gala dinner for 40 guests on a Hong Kong rooftop terrace facing the skyline, combining a cocktail reception, traditional performances, fine-dining service and a table design built around the view. Our team also runs launches, conferences and incentive programmes that combine both cities in one trip.",
        ],
      },
    ],
    venues: [
      { name: "Hong Kong rooftop terraces", note: "Harbour and skyline views for receptions and dinners of 40 to 150 guests." },
      { name: "Hong Kong harbourfront hotels", note: "Ballrooms and private dining rooms for galas and conferences." },
      { name: "Harbour cruises", note: "Private boats on Victoria Harbour for sunset receptions." },
      { name: "Shenzhen convention centres", note: "Large halls, such as the Shenzhen World Exhibition & Convention Center, for conferences and trade fairs." },
      { name: "Shenzhen hotels and creative districts", note: "Modern ballrooms and converted industrial spaces for launches and dinners." },
    ],
    notes: [
      { h: "Best months", p: "October to December is the most comfortable. Summers are hot and humid, and the typhoon season runs from about May to October, so outdoor plans need a back-up." },
      { h: "Two systems", p: "Shenzhen follows mainland rules, while Hong Kong has its own licensing system for venues, outdoor sites and performances. Our team plans for both." },
      { h: "Cross-border programmes", p: "Moving guests, equipment or performers between Shenzhen and Hong Kong needs time for visas, customs and transport. We plan both sides of the border." },
      { h: "Lead times", p: "Popular rooftop and harbour venues book early for the autumn and festive season." },
    ],
    cases: ["gala-40-hongkong"],
    services: ["launch-events", "gala-dinners", "events", "conferences", "shows-entertainment"],
    faq: [
      { q: "Do you have a team in Shenzhen and Hong Kong?", a: "Yes. Our Shenzhen and Hong Kong team works from both cities and covers the Greater Bay Area." },
      { q: "Can you organise a programme across Shenzhen and Hong Kong?", a: "Yes. We plan cross-border transport, customs for equipment and suppliers on both sides." },
      { q: "What size of event can you run in Shenzhen and Hong Kong?", a: "Any size. We're not limited by scale: from private rooftop dinners to conferences and galas for 1,000+ guests in hotels and convention centres." },
      { q: "Do you speak our language?", a: "Our team works in English, Russian, Italian and Chinese. In Shenzhen and Hong Kong our local staff also speak Cantonese, which makes communication across the region much more efficient." },
    ],
  },
];

export const cityById = (id: string) => CITIES.find((c) => c.id === id);
