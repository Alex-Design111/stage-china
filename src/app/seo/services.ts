// Service pages: /services and /services/<id>. Copy written from the cases, the service list and
// how the team actually works (brief → concept and 3D → itemised quote → tracked production timeline → on-site crew).
import type { Faq, ServicePage } from "./types";

export const SERVICES_HUB = {
  updated: "2026-12-27",
  metaTitle: "Event Management Company in China | Stagency China",
  metaDescription: "Plan a conference, gala or launch in China with one multilingual team for venue sourcing, supplier management, production and on-site delivery.",
  h1: "Event Management Services in China",
  intro: "Our event management company in Shanghai plans corporate events and MICE programmes across China for international teams. We turn your brief into a creative concept, shortlist venues and coordinate suppliers. Your producer manages the schedule, technical rehearsals and show day, with support for hotels and transport from our DMC team.",
  image: "/assets/content/great-wall-stage-show.jpg",
  imageAlt: "Show on an LED stage between golden dragons at a Great Wall gala dinner",
  blocks: [
    {
      h: "One team from the first sketch to the last cue",
      p: [
        "Most international companies planning an event in China end up juggling a venue, an AV supplier, a décor company, a performer agency and a local DMC. We bring all of that under one production team that works in English, Russian, Italian and Chinese, directly with the suppliers.",
        "Because Stagency China is the event production team of New Imagination DMC Group China, the same people can also arrange hotels, transport, guides and the rest of your programme. You get one plan and one point of contact.",
      ],
    },
  ],
};

// The five steps every project follows
export const PROCESS = [
  { h: "Brief and call", p: "You tell us the goal, the guests, the dates and the format. We clarify venue type, timing, show and technical needs." },
  { h: "Concept", p: "We come back with a concept and venue options, and 3D visuals of the stage and room if you need them, so everyone signs off on the same picture." },
  { h: "Production plan", p: "We map out the stage, guest flow and technical requirements, then agree who signs off each element." },
  { h: "Production timeline", p: "Each item gets a production and shipping time, a latest start date and a status we track until it's delivered on site." },
  { h: "On-site crew", p: "Our producers, technicians and staff run the set-up, rehearsals and show, and stay until the last guest leaves." },
];

// Questions that apply to every service page; each page adds its own
export const COMMON_FAQ: Faq[] = [
  { q: "How far ahead should we start planning?", a: "For a large gala or conference, three to six months gives the best choice of venues and time for permits and custom builds. Smaller events can come together in a few weeks, depending on venue availability." },
  { q: "Which languages does your team work in?", a: "English, Russian, Italian and Chinese, with one producer as your main contact." },
  { q: "Can we pay from abroad?", a: "Yes. We accept payments from abroad in different currencies." },
  { q: "Do you handle permits and approvals?", a: "Yes. We advise on what your event needs, from venue and heritage-site approvals to performance and safety filings, and handle the applications with the venue and the authorities." },
];

const IMG = "/assets/projects/";

export const SERVICES: ServicePage[] = [
  {
    id: "gala-dinners",
    name: "Gala dinners",
    updated: "2026-12-03",
    metaTitle: "Corporate Gala Dinner Production in China | Stagency China",
    metaDescription: "Gala dinners of any size, up to 1,000+ guests, in Shanghai, Beijing, Shenzhen, Hong Kong and at the Great Wall: venue, staging, décor, shows and AV in one team.",
    h1: "Corporate gala dinners in China",
    intro: "Gala dinners for international companies, from private dinners to ballrooms for 1,000 guests and more. We produce the whole evening: venue, stage, décor, show, AV and crew.",
    image: "/assets/content/drum-show-gala-stage.jpg",
    imageAlt: "Drummers in red performing on a gala dinner stage in front of a lantern-themed LED screen",
    blocks: [
      {
        h: "A gala that feels like China, produced to an international standard",
        p: [
          "A gala dinner is usually the moment guests remember from a trip to China. It has to look spectacular, run to the minute and work for every table in the room. We plan it as a show with dinner, not a dinner with a show: arrival, welcome drinks, opening, courses, performances and party, all timed around the speeches and the kitchen.",
          "We've produced galas at the foot of a Great Wall gate tower, among the karst peaks of Yangshuo, at the Shanghai Exhibition Center and in Beijing hotel ballrooms. Each one started from the same question: what should guests feel when they walk in?",
        ],
      },
      {
        h: "Venues that make the evening",
        p: [
          "Hotel ballrooms are weather-proof and easy, but China offers far more. Heritage sites, rooftops, art spaces and open-air locations all host private galas, each with its own permits, power, catering and transport questions. We tell you early what a venue really involves, so the choice is made on facts, not photos.",
          "For outdoor and heritage venues we plan a weather back-up, generators, toilets, kitchen space and guest flow from the coaches to the tables, and agree every detail with the site management in advance.",
        ],
      },
      {
        h: "Show, décor and technology in one plan",
        p: [
          "The stage, the LED screens, the lighting and the décor are designed together, so the room looks like one idea rather than five suppliers. Chinese elements such as lanterns, dragons, calligraphy or a lion dance can be woven in with a light touch, or the whole night can be built around a theme from your brand.",
          "We book performers directly: cultural shows, bands, DJs, acrobats and hosts, and we write the run of show that keeps them, the kitchen and your speakers in step.",
        ],
      },
    ],
    handle: [
      "Venue sourcing, site visits and booking",
      "Concept and theme (3D visuals on request)",
      "Stage, LED screens, sound and lighting",
      "Décor, table design and florals",
      "Photo zones and welcome areas",
      "Cultural shows, bands, DJs and MCs",
      "Menus, catering and drinks coordination",
      "Permits for heritage and outdoor sites",
      "Run of show, rehearsals and on-site crew",
    ],
    cases: ["great-wall-gala-beijing", "gala-1000-beijing", "wild-dining-yangshuo", "gala-400-shanghai", "gala-40-hongkong", "dinner-200-beijing"],
    cities: ["shanghai", "beijing", "shenzhen-hong-kong"],
    faq: [
      {"q": "Do you organise corporate Dinner & Dance events in China?", "a": "Yes. For Singapore and Malaysian teams planning an annual dinner or D&D, we coordinate awards, entertainment and dinner service. Send the award categories and a rough table count so we can plan the stage and photo sequence."},
      { q: "What size of gala dinner can you produce?", a: "We're not limited by scale. Our cases range from private dinners to 1,000 guests in a Beijing ballroom, and larger events are possible with the right venue." },
      { q: "Can we hold a gala dinner at the Great Wall?", a: "Yes, at selected sections and venues that allow private events, with the right approvals. We've produced a gala for 250 guests at the foot of a Great Wall gate tower, including the heritage-site permits and a marquee." },
      { q: "Do you arrange the food and drinks?", a: "We coordinate catering with the venue or an outside caterer, plan menus around your guests' dietary needs and time the service with the show." },
      ...COMMON_FAQ,
    ],
  },
  {
    id: "conferences",
    name: "Conferences",
    updated: "2026-12-01",
    metaTitle: "Conference Organiser in China | Stagency China",
    metaDescription: "Conferences for 100 to 1,000+ delegates in Beijing and Shanghai: stage design, LED, sound, registration, live streaming and on-site technical crew.",
    h1: "Conference management and production in China",
    intro: "As your conference organiser in Shanghai, Beijing or elsewhere in China, we plan dealer conferences, distributor summits and sales kick-offs for 100 to 1,000+ delegates. We design the stage, run the technology and keep every session on time.",
    image: IMG + "conference-1000-beijing-1.jpg",
    imageAlt: "Wide conference stage with LED screens and broadcast lighting in front of 1,000 delegates",
    blocks: [
      {
        h: "Dealer meetings and regional conferences",
        p: [
          "A conference stage has one job: to make your speakers and content look clear and confident to every seat in the hall. We design the set, LED screens and lighting around your agenda, from a plenary for 1,000 to a branded room for 100 partners, and can show it in 3D before anything is built.",
          "Opening moments matter. We've started conferences with laser shows, video openers and live performances, and handed over smoothly to the first speaker.",
        ],
      },
      {
        h: "Technology that just works",
        p: [
          "Sound, lighting, LED walls, confidence monitors, presentation playback and show control are run by our own technical team, with rehearsals before the doors open. For hybrid events we add live streaming and recording, and for international audiences we coordinate simultaneous interpretation.",
          "Behind the stage, a show caller keeps speakers, videos and transitions to the minute, so the agenda runs as planned.",
        ],
      },
      {
        h: "Delegates looked after from arrival",
        p: [
          "Registration, badges, signage and wayfinding are planned for the delegate flow of your venue. With New Imagination DMC behind us, we can also handle hotels, airport transfers, dinners and excursions around the conference, so your delegates deal with one team from landing to departure.",
        ],
      },
    ],
    handle: [
      "Venue sourcing and floor plans",
      "Stage design and set build (3D on request)",
      "LED screens, projection, sound and lighting",
      "Show control, show caller and rehearsals",
      "Live streaming, recording and hybrid sessions",
      "Interpretation equipment and coordination",
      "Registration, badges and signage",
      "Room branding and printed materials",
      "Technical crew on site",
    ],
    cases: ["conference-1000-beijing", "conference-250-beijing", "conference-400-shanghai", "conference-100-shanghai"],
    cities: ["beijing", "shanghai", "shenzhen-hong-kong"],
    faq: [
      {"q": "Can a regional sales meeting include a dealer conference?", "a": "Yes. Share the product demonstration schedule and expected group sizes. We can plan the main stage, separate distributor workshops and an evening awards ceremony around that agenda."},
      { q: "How many delegates can you handle?", a: "We're not limited by scale. Our cases run from partner conferences for 100 to plenaries for 1,000 delegates in Beijing, and larger programmes are possible with the right venue." },
      { q: "Can you stream our conference to people abroad?", a: "Yes. We set up live streaming and recording, and plan the platform with you, since some services are not accessible from mainland China." },
      { q: "Can you organise the delegates' hotels and transfers too?", a: "Yes. Through New Imagination DMC we arrange hotels, transfers, meals and activities around the conference." },
      ...COMMON_FAQ,
    ],
  },
  {
    id: "events",
    name: "Events",
    updated: "2026-12-01",
    metaTitle: "Corporate Events & Activations in China | Stagency China",
    metaDescription: "Parties, launches and activities in China, from rooftops to heritage sites: concept, permits, build, shows and on-site crew.",
    h1: "Corporate events and activations in China",
    intro: "Parties, product launches, team events and brand activations in places your guests won't expect, from an 80th-floor lounge in Beijing to an open-air lawn in Yangshuo. We find the place, build the experience and run the night.",
    image: "/assets/projects/wild-dining-yangshuo-6.jpg",
    imageAlt: "Outdoor dining beneath the mountains of Yangshuo",
    blocks: [
      {
        h: "From an idea to a night people talk about",
        p: [
          "Not every event fits a format. A launch might need a reveal, a party might need a skyline, and an incentive group might need an evening no one else has done. We start from what you want guests to feel, then find the venue, the build and the show to match.",
          "Our recent events include a rooftop party with a kinetic light installation, an evening for 200 guests on the 80th floor of a Beijing tower and a long-table dinner among the karst mountains of Yangshuo.",
        ],
      },
      {
        h: "Unusual venues, handled properly",
        p: [
          "Rooftops, art spaces, heritage buildings and outdoor sites make memorable events, and each comes with its own rules on noise, power, capacity and access. We check them before you commit and take care of the approvals, the safety plan and the logistics, so the surprise stays for your guests.",
        ],
      },
      {
        h: "Activities and experiences",
        p: [
          "For incentive and team programmes we design activities that show a different side of China: cultural workshops, themed dinners, performances and creative challenges. With New Imagination DMC we can combine them with sightseeing, hotels and transport in one programme.",
        ],
      },
    ],
    handle: [
      "Event concept and theming",
      "Unusual venue sourcing and approvals",
      "Set build, décor and special effects",
      "DJs, bands, performers and hosts",
      "Sound, lighting and video",
      "Team activities and cultural workshops",
      "Photo zones, gifts and souvenirs",
      "Photo, video and aftermovie",
      "On-site event staff",
    ],
    cases: ["skyline-party-beijing", "event-80th-floor-beijing", "wild-dining-yangshuo", "dinner-200-beijing"],
    cities: ["beijing", "shanghai", "shenzhen-hong-kong"],
    faq: [
      {"q": "Can you produce a brand activation alongside a launch?", "a": "We can plan a hands-on product area and a reception alongside the main presentation."},
      { q: "Can you organise team activities as part of an incentive trip?", a: "Yes. We design activities and cultural workshops, and with New Imagination DMC we combine them with hotels, transport and sightseeing." },
      { q: "Do you work outside the big cities?", a: "Yes. We've produced an outdoor gala dinner in Yangshuo, near Guilin, and we work wherever your programme goes in China." },
      ...COMMON_FAQ,
    ],
  },
  {
    id: "launch-events",
    name: "Launch Events",
    updated: "2026-12-30",
    metaTitle: "Product Launch Events & Brand Experiences in China | Stagency China",
    metaDescription: "Plan a brand debut, product presentation or launch ceremony in China with Stagency China. We handle venues, stage design, live demos and show production.",
    h1: "Launch Events & Brand Experiences",
    intro: "Introducing your brand to China or unveiling a new product? We plan the first look, from an intimate press preview in Shanghai to a live presentation for distributors in Beijing.",
    image: "/assets/content/kinetic-light-installation.jpg",
    imageAlt: "Pink and blue kinetic lighting suspended above an event in Beijing",
    blocks: [
      { h: "Brand introductions", p: ["Give local partners and journalists time with the people behind the brand. A short founder presentation can lead into guided previews, interviews and a private reception."] },
      { h: "Product presentations", p: ["Show the product in use. For a small device, a close-up camera can bring the demonstration to the back row. Guests can then try it at staffed stations."] },
      { h: "Launch ceremonies", p: ["For a joint launch, we rehearse the speakers, countdown and reveal together. Lighting, sound and screen content follow the same cue so the audience and cameras catch the moment."] },
    ],
    handle: ["Venue scouting and floor plans", "Stage and display design", "Product reveals and live demos", "Bilingual presenters and interpretation", "LED screens, lighting and sound", "Show calling and rehearsals", "Photography and live streaming", "Guest registration and VIP receptions"],
    cases: ["conference-1000-beijing", "skyline-party-beijing", "conference-400-shanghai"],
    cities: ["shanghai", "beijing", "shenzhen-hong-kong"],
    faq: [
      { q: "Can we combine a press preview with a distributor event?", a: "Yes. We can schedule interviews and product photography before the main presentation, then reset the room for demonstrations and partner meetings." },
      { q: "Can our team present from overseas?", a: "We can connect remote speakers to the stage, rehearse the handover and prepare a recorded backup for the presentation." },
      { q: "What do you need to plan a reveal?", a: "Tell us who will attend and what they should see first. Product dimensions, power needs, a preferred city and a launch date help us check venues and plan the demonstration." },
    ],
  },
  {
    id: "av-technical",
    name: "AV & technical",
    updated: "2026-12-01",
    metaTitle: "Event AV, LED & Stage Production in China | Stagency China",
    metaDescription: "Sound, lighting, LED screens, projection, special effects and show control for events in China, planned and run by our own technical team.",
    h1: "Event AV, LED and stage production in China",
    intro: "Sound, lighting, LED screens, projection, special effects and show control for conferences, galas and parties in China. Planned by our technical team, rehearsed before the doors open and run on the night.",
    image: "/assets/content/ballroom-stage-lighting-led.jpg",
    imageAlt: "Hotel ballroom set for a gala dinner, with a lighting truss of moving heads, an LED stage wall and side screens",
    blocks: [
      {
        h: "Technology planned with the creative, not after it",
        p: [
          "The best events look effortless because the technology was designed with the stage and the show from day one. Our technical planners work alongside the designers: screen sizes and sightlines, rigging points, power, lighting positions and the cues that tie it all together.",
          "China has excellent equipment and suppliers, but quality varies widely. We specify exactly what we need, check it in the warehouse and on site, and run it with technicians we know.",
        ],
      },
      {
        h: "From a branded room to a laser show",
        p: [
          "We've lit a 1930s concrete dome for a conference at 1933 Shanghai, built wide LED stages for 1,000-guest galas and conferences in Beijing, opened a conference with a laser show and hung a kinetic light installation over a rooftop dance floor. Special effects such as lasers, CO2, confetti or cold sparks are planned with the venue's safety rules in mind.",
        ],
      },
      {
        h: "Show control on the night",
        p: [
          "A show caller runs the event from a written cue list: walk-in music, videos, speaker mics, lighting states and performer entrances. Rehearsals happen before guests arrive, and our engineers stay at their desks until the last cue.",
        ],
      },
    ],
    handle: [
      "Technical planning, rigging and power",
      "Sound systems and microphones",
      "Stage and architectural lighting",
      "LED walls, projection and mapping",
      "Lasers and special effects",
      "Show control and cue lists",
      "Live streaming and recording",
      "Photo, video and aftermovie",
      "On-site engineers and technicians",
    ],
    cases: ["conference-250-beijing", "gala-1000-beijing", "conference-1000-beijing", "skyline-party-beijing", "conference-400-shanghai"],
    cities: ["beijing", "shanghai", "shenzhen-hong-kong"],
    faq: [
      {"q": "What should an overseas AV producer send?", "a": "Start with the stage drawing, venue plan, screen sizes and playback list. Highlight equipment that must match an international specification."},
      { q: "Can you supply AV only, without the rest of the production?", a: "Yes. We can take on the technical production alone and work with your agency, venue or designers." },
      { q: "Are lasers and special effects allowed at venues in China?", a: "Often, but rules depend on the venue and the city. We check what's allowed before we propose an effect and plan it with the venue's safety team." },
      ...COMMON_FAQ,
    ],
  },
  {
    id: "shows-entertainment",
    name: "Shows & entertainment",
    updated: "2026-12-01",
    metaTitle: "Chinese Cultural Shows for Corporate Events | Stagency",
    metaDescription: "Lion and dragon dances, face-changing, fusion bands, LED acts and hosts for corporate events in Shanghai, Beijing, Shenzhen and Hong Kong.",
    h1: "Chinese cultural shows and entertainment for events",
    intro: "Lion and dragon dances, face-changing, acrobats, fusion Chinese bands, LED acts, DJs and bilingual hosts for corporate events across China, from Shanghai and Beijing to Shenzhen and Hong Kong. We book the performers directly and fit them into your show.",
    image: "/assets/content/aerial-hoop-performer.jpg",
    imageAlt: "Aerial hoop performer in front of a red and gold LED screen at a gala dinner",
    blocks: [
      {
        h: "Moments your guests will talk about",
        p: [
          "For many international guests, a performance is the moment China becomes real. A lion dance at the welcome, a face-changing act between courses or acrobats before the party can turn a good evening into a memorable one, as long as it's chosen and timed well.",
          "We help you pick acts that fit your audience and your message, from traditional performances to modern fusion and high-tech shows, and we write them into the run of show so they never compete with your speeches.",
        ],
      },
      {
        h: "Performers we know",
        p: [
          "We work directly with performers and agencies in Beijing, Shanghai, Shenzhen, Hong Kong and beyond. We agree costumes, music, stage space and timings with every act well before the night.",
          "Performances by foreign artists in mainland China need approval from the local culture authorities, and some venues need performance filings. We tell you what applies and handle the paperwork.",
        ],
      },
      {
        h: "Hosts, staff and the people around the show",
        p: [
          "Bilingual MCs keep the evening moving in your languages, and hostesses and event staff look after guests from arrival to departure. We brief every one of them on your programme and your brand.",
        ],
      },
    ],
    handle: [
      "Lion and dragon dances",
      "Face-changing, acrobats and martial arts",
      "Traditional and fusion music",
      "Bands, DJs and singers",
      "LED, robot and hi-tech acts",
      "Bilingual MCs and hosts",
      "Hostesses and event staff",
      "Performance approvals and filings",
    ],
    cases: ["great-wall-gala-beijing", "gala-40-hongkong", "wild-dining-yangshuo", "gala-1000-beijing", "dinner-200-beijing"],
    cities: ["beijing", "shanghai", "shenzhen-hong-kong"],
    faq: [
      {"q": "How should we brief an incentive show?", "a": "Include the room layout, audience languages and available changeover time. These determine which acts can perform between courses."},
      { q: "Do foreign performers need a permit to perform in China?", a: "Commercial performances by foreign artists in mainland China need approval from the local culture and tourism authorities. Allow several weeks; we prepare the application with you." },
      { q: "Can performances be adapted to our brand?", a: "Yes. Costumes, music, props and even choreography can be adapted to your colours, product or theme." },
      ...COMMON_FAQ,
    ],
  },
  {
    id: "exhibition-stands",
    name: "Exhibition stands",
    updated: "2026-12-04",
    metaTitle: "Exhibition Stand Design & Build in China | Stagency China",
    metaDescription: "Exhibition stand and pavilion design and build in China: construction and installation, space booking, consulting, stand staff and 3D on request.",
    h1: "Exhibition stand design and build in China",
    intro: "Stands and pavilions for international brands at China's trade fairs, from a 50 m² product stand to a 260 m² pavilion. We design, build and install the stand, and help with everything around it: booking space, consulting, staff and events.",
    image: "/assets/MF_1.jpg",
    imageAlt: "3D visual of a 260 m² medical AI exhibition pavilion with demo areas and integrated screens",
    blocks: [
      {
        h: "Design that works on the show floor",
        p: [
          "A trade-fair stand has seconds to catch a visitor's eye and days to work for your sales team. We design around both: a clear brand message from the aisle, products where people can touch them, and meeting space that feels calm.",
          "Our recent designs include a 260 m² pavilion for a medical AI company in Shanghai, an 80 m² hospitality lounge for a technology company in Beijing and a compact 50 m² stand for a forestry machinery brand.",
        ],
      },
      {
        h: "From design to a finished stand",
        p: [
          "If you need it, you can walk through the stand in 3D before anything is ordered. We prepare the drawings for organiser approval, build the stand, install it at the fair and take it down when the show closes.",
        ],
      },
      {
        h: "Everything around the stand",
        p: [
          "We help you book space at the right fair, advise on preparation and the organiser's rules, and provide stand staff and interpreters. Around the fair we produce client dinners, receptions and launch parties.",
        ],
      },
    ],
    handle: [
      "Stand concept and layout (3D on request)",
      "Stand and pavilion construction",
      "Installation and dismantling",
      "Lighting, screens and graphics",
      "Drawings and organiser approvals",
      "Booking space and consulting",
      "Stand staff and interpreters",
      "Dinners and receptions around the fair",
    ],
    cases: ["tech-pavilion", "tech-lounge", "timber-booth"],
    cities: ["shanghai", "beijing"],
    faq: [
      {"q": "Can you work from a US trade show booth design?", "a": "Send the booth drawings, exhibitor manual and handover date. Our exhibition stand team checks build dimensions, finishes and on-site installation requirements."},
      { q: "Do you also build the stand?", a: "Yes. We design the stand, build it, install it at the fair and take it down afterwards, and handle the drawings and approvals the organiser asks for." },
      { q: "Can you help us get space at a trade fair?", a: "Yes. We help book stand space, advise on choosing the fair and prepare everything the organiser needs. We can also provide stand staff and interpreters." },
      { q: "Which trade fairs do you work at?", a: "Shanghai and Beijing so far, and anywhere in China on request." },
      { q: "Can you also organise a client dinner during the fair?", a: "Yes. Receptions, client dinners and launch parties around trade fairs are a core part of our event work." },
      ...COMMON_FAQ,
    ],
  },
];

export const serviceById = (id: string) => SERVICES.find((s) => s.id === id);
