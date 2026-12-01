// Guides: /guides and /guides/<id>. Practical articles for planners early in their search.
// Facts checked 1 Dec 2026: 2027 holiday dates (State Council notice, 5 Nov 2026); the 1,000-participant
// threshold for public mass events (State Council Regulations, 2007); culture-authority approval for
// foreign performers; Auto Shanghai 2027 dates (Shanghai government, 30 Apr 2026).
import type { Guide } from "./types";

const IMG = "/assets/projects/";

export const GUIDES_HUB = {
  updated: "2026-12-01",
  metaTitle: "China Event Planning Guides | Stagency China",
  metaDescription: "Practical guides for foreign companies planning events in China: venues, permits, timelines, cultural shows and budgets.",
  h1: "Guides to planning events in China",
  intro: "Practical guides for international companies planning a gala, conference or incentive event in China, written by the producers who run them. Venues, permits, timelines, performances and the best months to go.",
};

export const GUIDES: Guide[] = [
  {
    id: "how-to-plan-a-corporate-event-in-china",
    title: "How to plan a corporate event in China",
    published: "2026-12-01",
    updated: "2026-12-01",
    metaTitle: "How to Plan a Corporate Event in China: Timeline | Stagency",
    metaDescription: "A month-by-month timeline for foreign companies planning a gala, conference or incentive event in China, with a free production timeline template.",
    h1: "How to plan a corporate event in China: a timeline for foreign companies",
    intro: "Planning an event in China from abroad works best backwards from the date. Here is the timeline we use for galas, conferences and incentive programmes of 100 to 1,000 guests, plus the things foreign companies most often miss. Download our production timeline template at the end.",
    image: "/assets/content/crew-building-gala-set.jpg",
    imageAlt: "Crew laying the stage floor and building a giant fan set for a gala dinner",
    blocks: [
      {
        h: "Six months or more before: set the frame",
        p: [
          "Agree what the event must achieve, who the guests are, the budget range and two or three possible date windows. Check those dates against Chinese public holidays and major trade fairs, which fill hotels and raise prices (see our guide to the best months for events in China).",
          "Shortlist one or two cities and bring in a local production team early. A producer who knows the venues can tell you in a day which ideas are easy, which need permits and which won't work, and that saves weeks of back-and-forth.",
        ],
      },
      {
        h: "Four to six months before: venue, concept and budget",
        p: [
          "Visit or video-tour the shortlisted venues, then lock the venue and dates with a contract and deposit. In parallel, develop the concept: the look, the guest journey and the key moments, shown in 3D visuals so your stakeholders sign off on the same picture.",
          "Ask for an itemised quotation rather than a lump sum. Line-by-line pricing lets you compare options, cut what doesn't matter and see exactly where the money goes.",
          "This is also when permits start. Heritage sites, outdoor venues, foreign performers, drones and fireworks all need approvals that take weeks, sometimes months.",
        ],
      },
      {
        h: "Two to three months before: production",
        p: [
          "Turn the concept into a production timeline: every item to be made, from the stage set to the badges, with its production time, shipping time and the latest date it must start. Custom builds, printed materials, branded gifts and costumes all have lead times that are easy to underestimate.",
          "Book performers, MCs and technical crew, agree menus with the venue, and draft the run of show minute by minute. Start guests' visa checks now: many nationalities can enter China visa-free for short stays, but the rules depend on the passport and change often.",
        ],
      },
      {
        h: "Four to six weeks before: final details",
        p: [
          "Confirm final guest numbers, dietary needs and seating. Approve all branding, screen content and printed files. Share the technical rider, floor plans and rehearsal schedule with the venue, and brief speakers on timings and stage cues.",
        ],
      },
      {
        h: "Event week: build, rehearse, run",
        p: [
          "Set-up usually starts one or two days before, depending on the venue. Plan a technical rehearsal and, for galas, a full run-through with performers. On the night, a show caller keeps every cue on time while the producer looks after you and your guests. Afterwards come load-out, final invoices and, for companies in China, official VAT invoices (fapiao).",
        ],
      },
      {
        h: "What foreign companies often miss",
        p: ["A few things catch out even experienced planners:"],
        list: [
          "Many foreign apps, including Google services and WhatsApp, don't work on mainland networks without international roaming or a VPN. Set up WeChat groups for guest communication.",
          "Suppliers usually expect deposits, and paying them from abroad takes time. A local production partner can contract and pay suppliers in China for you.",
          "Any map shown on screens or in print must follow China's official map rules. Use an approved standard map.",
          "Public advertising rules restrict superlatives such as \"best\" or \"No. 1\" on public-facing signage.",
          "Bringing equipment or printed materials into China needs customs paperwork. Sourcing locally is often faster and cheaper.",
        ],
      },
    ],
    download: {
      label: "Download the production timeline template",
      href: "/downloads/china-event-production-timeline-template.xlsx",
      note: "The Excel template we use to track every item: production and shipping days, latest start date and status. Free, no sign-up.",
    },
    services: ["gala-dinners", "conferences", "events"],
    cities: ["shanghai", "beijing", "shenzhen-hong-kong"],
    cases: ["gala-1000-beijing", "conference-1000-beijing", "great-wall-gala-beijing"],
  },
  {
    id: "event-venues-shanghai",
    title: "Event venues in Shanghai for corporate groups",
    published: "2026-12-01",
    updated: "2026-12-01",
    metaTitle: "Event Venues in Shanghai for Corporate Groups | Stagency",
    metaDescription: "Where to hold a corporate gala, conference or reception in Shanghai: heritage buildings, art spaces, hotels, river cruises and convention centres.",
    h1: "Event venues in Shanghai for corporate groups",
    intro: "Shanghai has venues for every kind of corporate event, from 1930s landmarks to riverside art spaces and vast convention centres. Here is how we think about choosing one, with venue types and examples we know well.",
    image: IMG + "conference-400-shanghai-2.jpg",
    imageAlt: "Conference set-up inside 1933 Shanghai with stage lighting on the concrete structure",
    blocks: [
      {
        h: "Start with the guest experience, not the venue list",
        p: [
          "The right venue depends on what guests should feel and do. A conference needs sightlines, breakout rooms and easy access; a gala needs atmosphere, kitchen support and space for a show; a launch needs a reveal moment and good photos. Decide that first, then look at venues.",
          "Then check the practical side: real capacity for your layout (not the brochure maximum), set-up and load-out times, power, rigging points, noise limits, catering rules and how guests arrive.",
        ],
      },
      {
        h: "Heritage and landmark buildings",
        p: [
          "Shanghai's architecture is its signature. 1933 Shanghai, a former municipal abattoir built in 1933, has a concrete Art Deco interior of ramps, bridges and a central atrium that makes a striking conference or launch venue; we lit its dome as part of a stage design for 400 delegates. Along the Bund, historic banks, hotels and rooftops face the Pudong skyline and suit receptions and dinners.",
          "Heritage venues often limit what can be fixed to walls and floors, and may have earlier finishing times. Plan the build around those rules.",
        ],
      },
      {
        h: "Art spaces and converted industrial buildings",
        p: [
          "The West Bund riverside has museums, galleries and former industrial halls that host fashion shows, launches and receptions. These venues offer large open floors and a creative backdrop, but usually arrive empty: lighting, furniture, catering and even power may need to be brought in.",
        ],
      },
      {
        h: "Hotels and convention centres",
        p: [
          "Five-star hotel ballrooms in Puxi and Pudong are the easiest choice for large galas and plenary sessions: weather-proof, with kitchens, rigging and staff on site. For several hundred guests, convention venues such as the Shanghai Convention Center offer larger halls; we produced a gala dinner for 400 there. The National Exhibition and Convention Center in Qingpu hosts the city's biggest trade fairs.",
        ],
      },
      {
        h: "On the river",
        p: [
          "Private cruises on the Huangpu River turn a welcome evening into a sightseeing tour of the Bund and Lujiazui skylines. Capacity, catering and sound are more limited than on land, so they work best for receptions rather than full shows.",
        ],
      },
      {
        h: "Timing and booking",
        p: ["Shanghai's busiest months for events are spring and autumn."],
        list: [
          "Book popular venues three to six months ahead for April–May and October–November.",
          "Hotels fill during big trade fairs such as the China International Import Expo in November.",
          "June and early July bring the plum-rain season; plan outdoor elements with a back-up.",
        ],
      },
    ],
    services: ["conferences", "gala-dinners", "events"],
    cities: ["shanghai"],
    cases: ["conference-400-shanghai", "gala-400-shanghai", "conference-100-shanghai"],
  },
  {
    id: "unique-event-venues-beijing",
    title: "Unique event venues in Beijing, from rooftops to the Great Wall",
    published: "2026-12-01",
    updated: "2026-12-01",
    metaTitle: "Unique Event Venues in Beijing | Stagency China",
    metaDescription: "Unusual venues for corporate events in Beijing: the Great Wall, skyline rooftops, art districts, courtyards and Olympic venues, and what each involves.",
    h1: "Unique event venues in Beijing, from rooftops to the Great Wall",
    intro: "Beijing can host events no other city can match, from a gala at the Great Wall to a party 80 floors above the CBD. Here are the venue types we use for incentive and corporate groups, and what each one involves.",
    image: "/assets/content/great-wall-gala-setup-aerial.jpg",
    imageAlt: "Aerial view of gala tables and a dragon-themed stage being set up by a Great Wall gate tower",
    blocks: [
      {
        h: "The Great Wall",
        p: [
          "A private dinner at the Great Wall is the event many groups dream of, and it is possible at selected sections and venues that accept private events. It needs approval from the site management and the relevant authorities, a build that respects the heritage site, and careful logistics: coaches, kitchens, generators, toilets and a weather plan.",
          "We produced a gala dinner for 250 guests at the foot of a Great Wall gate tower, with a clear-roof marquee facing the tower, an LED stage, Chinese festive décor and a dragon dance. Start planning such an event at least four to six months ahead.",
        ],
      },
      {
        h: "Skyline rooftops and high-rise lounges",
        p: [
          "The towers of the Central Business District have bars and lounges with panoramic views, ideal for welcome receptions and parties of up to a few hundred guests. We've produced an evening for 200 guests on the 80th floor and a rooftop party with a kinetic light installation. Check lift capacity for guests and equipment, and the venue's rules on sound and build times.",
        ],
      },
      {
        h: "Art districts",
        p: [
          "The 798 Art District, set in former factory buildings, has galleries and halls for launches, exhibitions and creative evenings. Like most industrial venues, they offer character and space but need lighting, furniture and catering brought in.",
        ],
      },
      {
        h: "Courtyards and traditional settings",
        p: [
          "Restored courtyard houses in the hutongs and traditional restaurants suit intimate dinners and cultural evenings for smaller groups. Access is often by foot or small vehicle through narrow lanes, so plan arrivals carefully.",
        ],
      },
      {
        h: "Olympic and large-scale venues",
        p: [
          "For very large events, venues in the Olympic Park, such as the National Stadium and the National Aquatics Center, and the city's big hotel ballrooms host productions for thousands. We've produced a gala dinner for 1,000 guests and a conference for 1,000 delegates in Beijing.",
        ],
      },
      {
        h: "Beyond the city",
        p: [
          "Within a few hours of Beijing, resort destinations near the Great Wall and Yanqi Lake host conferences and incentive programmes in a calmer setting, with the Wall as a backdrop for activities.",
        ],
      },
      {
        h: "Things to plan for in Beijing",
        p: [""],
        list: [
          "Security tightens around major state events; deliveries, drones and approvals can be affected.",
          "Winters are cold and dry, and spring can be windy and dusty: outdoor events work best in May–June and September–October.",
          "Avoid National Day Golden Week in early October, when sites are crowded and prices high.",
        ],
      },
    ],
    services: ["gala-dinners", "events", "conferences"],
    cities: ["beijing"],
    cases: ["great-wall-gala-beijing", "event-80th-floor-beijing", "skyline-party-beijing"],
  },
  {
    id: "event-permits-china",
    title: "Event permits in China: what foreign companies need to know",
    published: "2026-12-01",
    updated: "2026-12-01",
    metaTitle: "Event Permits in China for Foreign Companies | Stagency",
    metaDescription: "Which approvals a corporate event in China may need: mass-event rules, heritage sites, foreign performers, drones, fireworks and venue safety plans.",
    h1: "Event permits in China: what foreign companies need to know",
    intro: "Most private corporate events in hotels need no special permit. The approvals start when an event is open to the public, uses a heritage or outdoor site, brings in foreign performers or adds drones and fireworks. Here's an overview from the producers who handle these applications. Rules vary by city and change over time, so treat this as a starting point, not legal advice.",
    image: "/assets/content/venue-security-check.jpg",
    imageAlt: "Security check-in with scanners and staff at the entrance of a large event venue",
    blocks: [
      {
        h: "Events open to the public with 1,000 or more people",
        p: [
          "China's Regulations on the Safety Management of Large-scale Mass Activities cover events held for the public where 1,000 or more people are expected per session, such as concerts, exhibitions, festivals and sports events. The organiser must apply to the public security authorities for a safety permit, with a safety plan, venue details and the people responsible.",
          "Private corporate events with invited guests, such as a gala dinner or a company conference, usually fall outside these rules because they aren't open to the public. Venues may still ask for a safety plan for large groups, and cities can apply their own procedures, so check early with your producer and venue.",
        ],
      },
      {
        h: "Heritage sites",
        p: [
          "Events at the Great Wall, temples and other protected sites need approval from the site management and the relevant cultural heritage and local authorities. Expect rules on what can be built, how it is fixed, noise, lighting, guest numbers and finishing times. These approvals take the longest, so start four to six months ahead.",
        ],
      },
      {
        h: "Foreign performers",
        p: [
          "Commercial performances by foreign artists in mainland China need approval from the local culture and tourism authorities, based on the performance agreement, performer details and programme. Performers also need the right visa: a tourist visa doesn't cover paid performances. Allow several weeks for approval, plus visa time.",
          "Chinese performers booked through licensed agencies are simpler, which is one reason many corporate galas feature local acts.",
        ],
      },
      {
        h: "Drones, fireworks and special effects",
        p: [
          "Drones must be registered and need approval to fly in controlled airspace; central Beijing is a no-fly zone, and drone light shows need airspace approval from the aviation and public security authorities. Fireworks need police permission and are banned in many city centres. Indoor effects such as lasers, cold sparks, CO2 and confetti depend on the venue's safety rules.",
        ],
      },
      {
        h: "Outdoor venues and public space",
        p: [
          "Outdoor events may need permission from the landowner, the local district and sometimes the police, depending on the site and size. Expect rules on noise, power, temporary structures and crowd flow, and plan a weather back-up.",
        ],
      },
      {
        h: "Branding, screens and print",
        p: ["Content shown at your event also follows Chinese rules:"],
        list: [
          "Maps on screens or in print must follow China's official map rules.",
          "Public-facing advertising may not use superlatives such as \"best\" or \"No. 1\".",
          "Imported printed materials and equipment need customs clearance.",
        ],
      },
      {
        h: "Shenzhen and Hong Kong: two systems",
        p: [
          "Shenzhen follows mainland rules, while Hong Kong has its own licensing system for venues, public entertainment and outdoor events. Our Shenzhen and Hong Kong team handles both sides for cross-border programmes.",
        ],
      },
    ],
    services: ["events", "gala-dinners", "shows-entertainment"],
    cities: ["beijing", "shanghai", "shenzhen-hong-kong"],
    cases: ["great-wall-gala-beijing", "wild-dining-yangshuo"],
  },
  {
    id: "chinese-cultural-performances-for-corporate-events",
    title: "Chinese cultural performances for corporate events",
    published: "2026-12-01",
    updated: "2026-12-01",
    metaTitle: "Chinese Performances for Corporate Events | Stagency",
    metaDescription: "Lion and dragon dances, face-changing, acrobats, kung fu and traditional music: how to choose and stage Chinese performances at a corporate event.",
    h1: "Chinese cultural performances for corporate events",
    intro: "A well-chosen performance is often the moment international guests remember from an event in China. Here are the acts we book most often, what each needs on stage, and how to fit them into a corporate programme.",
    image: "/assets/content/kung-fu-fan-dancers.jpg",
    imageAlt: "Martial arts performers in red with silk fans and drums on a gala stage",
    blocks: [
      {
        h: "Lion dance",
        p: [
          "Two performers inside a lion costume, with drums, cymbals and gongs. It brings energy and good luck, and makes a perfect welcome or opening. The \"eye-dotting\" ceremony, where a guest of honour paints the lion's eyes to awaken it, is a natural moment for your CEO. Acrobatic versions on high poles need extra floor space and ceiling height.",
        ],
      },
      {
        h: "Dragon dance",
        p: [
          "A team of performers carries a long dragon on poles, weaving it through the room or across the stage. It needs a clear path and works especially well outdoors or in large ballrooms. We opened our Great Wall gala with one.",
        ],
      },
      {
        h: "Face-changing",
        p: [
          "From Sichuan opera, the performer switches masks in a fraction of a second, too fast to follow. It's short, needs little space and works between courses or as a walk-around act at tables.",
        ],
      },
      {
        h: "Acrobatics and kung fu",
        p: [
          "Chinese acrobats and martial arts teams deliver high-impact sets of a few minutes each, ideal before the party starts. Check ceiling height, stage size and floor surface, and keep sets short so the evening keeps moving.",
        ],
      },
      {
        h: "Traditional and fusion music",
        p: [
          "Ensembles with guzheng, erhu and pipa create atmosphere during arrival and dinner. Fusion bands mix traditional instruments with modern arrangements, and can play your company's walk-up music or a song from your guests' country in a Chinese style.",
        ],
      },
      {
        h: "Live arts and experiences",
        p: [
          "Calligraphers, paper-cutting artists and tea masters can work at stations during a reception, creating personalised souvenirs for guests. They need little space and give guests something to take home.",
        ],
      },
      {
        h: "How to programme performances",
        p: ["A few rules we follow:"],
        list: [
          "Keep sets short, usually 5 to 12 minutes, and spread them through the evening.",
          "Never put a performance during speeches or when the main course is served.",
          "Check stage size, ceiling height and floor for every act, especially acrobats and pole lions.",
          "Costumes, props and music can carry your brand colours or theme.",
          "Foreign performers need approval from the culture authorities; local acts are simpler.",
        ],
      },
    ],
    services: ["shows-entertainment", "gala-dinners"],
    cities: ["beijing", "shanghai", "shenzhen-hong-kong"],
    cases: ["great-wall-gala-beijing", "gala-40-hongkong", "wild-dining-yangshuo"],
  },
  {
    id: "best-time-for-events-in-china",
    title: "Best months for events in China",
    published: "2026-12-01",
    updated: "2026-12-01",
    metaTitle: "Best Months for Events in China | Stagency China",
    metaDescription: "When to hold a corporate event in China: weather by city, 2027 public holidays, Golden Weeks and the trade fairs that fill hotels.",
    h1: "Best months for events in China: weather, holidays and trade fairs",
    intro: "The best time for an event in China depends on the city, the format and what else is happening that week. Here's how weather, public holidays and major trade fairs shape the calendar, with 2027 dates.",
    image: "/assets/content/karst-outdoor-lunch.jpg",
    imageAlt: "Group lunch on an open terrace facing the karst mountains, framed by blossom",
    blocks: [
      {
        h: "The short answer",
        p: [
          "For most of China, spring (April to May) and autumn (September to November) are the best months for events, avoiding the national holiday weeks. Shenzhen, Hong Kong and the rest of southern China are most comfortable from October to December.",
        ],
      },
      {
        h: "Weather by city",
        p: [""],
        list: [
          "Beijing: best May–June and September–October. Cold, dry winters; windy, sometimes dusty springs; hot, rainy July–August.",
          "Shanghai: best April–May and October–November. Plum-rain season in June and early July; hot, humid summers with occasional typhoons.",
          "Shenzhen, Hong Kong and Guangzhou: best October–December. Hot, humid summers; typhoon season from about May to October.",
          "Guilin and Yangshuo: best September–November. The rainy season peaks in late spring and early summer.",
        ],
      },
      {
        h: "Public holidays in 2027",
        p: [
          "China's State Council published the 2027 holiday schedule on 5 November 2026. The two long breaks are the Spring Festival, from 5 to 13 February, and National Day, from 1 to 7 October. Labour Day brings another five-day break in early May.",
          "During these weeks, hotels and attractions are crowded and expensive, transport is busy and many suppliers and factories slow down or close, especially around the Spring Festival. Some weekends before or after the holidays become working days.",
        ],
      },
      {
        h: "Trade fairs that fill hotels",
        p: ["Large fairs push up hotel prices and venue demand in their cities:"],
        list: [
          "Canton Fair, Guangzhou: two sessions every year, mid-April to early May and mid-October to early November.",
          "Auto Shanghai 2027: 25 April to 2 May 2027 at the National Exhibition and Convention Center.",
          "China International Import Expo, Shanghai: every November.",
        ],
      },
      {
        h: "Indoor events are flexible",
        p: [
          "Conferences and ballroom galas can run any month, as long as you avoid the holiday weeks and big trade fairs. Winter can even be an advantage: lower hotel rates outside the festive season and good availability at popular venues.",
          "Outdoor and heritage-site events are where the season really matters. Plan them for spring or autumn, and always with a weather back-up.",
        ],
      },
    ],
    services: ["gala-dinners", "conferences", "events"],
    cities: ["beijing", "shanghai", "shenzhen-hong-kong"],
    cases: ["wild-dining-yangshuo", "great-wall-gala-beijing", "gala-40-hongkong"],
  },
];

export const guideById = (id: string) => GUIDES.find((g) => g.id === id);
