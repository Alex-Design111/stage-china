// Guides: /guides and /guides/<id>. Practical articles for planners early in their search.
// Facts checked 1 Dec 2026: 2027 holiday dates (State Council notice, 5 Nov 2026); the 1,000-participant
// threshold for public mass events (State Council Regulations, 2007); culture-authority approval for
// foreign performers; Auto Shanghai 2027 dates (Shanghai government, 30 Apr 2026).
import type { Guide } from "./types";

const IMG = "/assets/projects/";

export const GUIDES_HUB = {
  updated: "2026-12-30",
  metaTitle: "China Event Planning Guides | Stagency China",
  metaDescription: "Practical guides for foreign companies planning events in China: venues, permits, timelines, cultural shows and rehearsals.",
  h1: "Guides to planning events in China",
  intro: "Practical guides for international companies planning a gala, conference or incentive event in China, written by the producers who run them. Venues, permits, timelines, performances and the best months to go.",
};

export const GUIDES: Guide[] = [

  {
    id: "corporate-incentive-trips-china",
    title: "Corporate incentive trips to China",
    h1: "How to plan a corporate incentive trip to China",
    metaTitle: "Corporate Incentive Trips to China | Stagency China",
    metaDescription: "Compare Shanghai and Beijing for a corporate incentive trip. Build a three-day reward programme with guest activities, transfers and an awards dinner.",
    updated: "2026-12-30", published: "2026-12-30",
    image: IMG + "gala-400-shanghai-1.jpg", imageAlt: "Gala dinner for 400 guests in Shanghai",
    blocks: [
      {h:"What should the winners remember?", p:["For a sales team flying in from Singapore, start with the moment you want everyone to share. If that is an awards dinner overlooking the Bund, choose a Shanghai hotel within easy reach of the dinner venue. If the highlight is a Great Wall visit, base the group in Beijing and keep that afternoon free of meetings."]},
      {h:"A three-day Shanghai itinerary", p:["Day one brings staggered arrivals and a welcome dinner at the hotel. Save the awards for the second evening so guests arriving late can still join the ceremony.","On day two, offer a neighbourhood walk or a hands-on workshop. Bring both groups back to the hotel before the evening transfer. On day three, offer breakfast and optional time together before departures."]},
      {h:"How the guest list shapes the show", p:["For 120 guests including 24 award winners, a minute per winner takes 24 minutes before introductions and group photos. Rehearse the walk from the furthest table. Agree with the banquet captain when service will pause and which course follows the last award."]},
      {h:"What to include in the brief", p:["Send the city options, travel dates, departure airports, guest count and preferred activities. Specify whether partners are invited and which travel arrangements are in place.","Agree who will coordinate transport, activities, dinner and show production. Agree who will handle flight changes, accessibility requests and a wet-weather alternative before confirming the programme."]}
    ],
    services:["gala-dinners","events"], cities:["shanghai","beijing"], venues:["shanghai","beijing"],
    cases:["gala-400-shanghai","great-wall-gala-beijing","conference-100-shanghai"]
  },
  {
    "id": "planning-china-from-singapore",
    "title": "How to plan a China event from Singapore",
    "h1": "How to plan a China event from Singapore",
    "metaTitle": "How to plan a China event from Singapore | Stagency",
    "intro": "Plan a conference or gala in China from Singapore. Compare venue options, divide responsibilities and check the guest route before your site visit. Decide who approves the venue, stage design and programme.",
    "metaDescription": "Start with a decision sheet that your Singapore team and the local producer can both update.",
    "updated": "2026-12-30",
    "published": "2026-12-30",
    "image": "/assets/projects/conference-100-shanghai-1.jpg",
    "imageAlt": "Partner meeting in Shanghai",
    "blocks": [
      {
        "h": "Before a pitch",
        "p": [
          "Ask for two venue options with identical production assumptions. Check whether the crew can rehearse the day before the show. Check freight access and crew meals on both."
        ]
      },
      {
        "h": "Before the flight",
        "p": [
          "Review a marked floor plan together. Trace the route from coach drop-off to registration, then from the last table to the stage. List the checks that need a site visit and give each one an owner."
        ]
      }
    ],
    "services": [
      "conferences",
      "gala-dinners"
    ],
    "cities": [
      "shanghai",
      "beijing"
    ],
    "cases": [
      "conference-100-shanghai",
      "gala-400-shanghai",
      "conference-1000-beijing"
    ]
  },
  {
    "id": "china-production-partner",
    "title": "Choosing a local production partner in China",
    "h1": "Choosing a local production partner in China",
    "metaTitle": "Choosing a local production partner in China | Stagency",
    "intro": "Choose a local event production partner in China. Compare technical proposals and who handles changes on show day. A product reveal is a useful test of technical planning.",
    "metaDescription": "Ask two potential partners to plan the same scene from your show.",
    "updated": "2026-12-30",
    "published": "2026-12-30",
    "image": "/assets/projects/conference-1000-beijing-1.jpg",
    "imageAlt": "Conference stage in Beijing",
    "blocks": [
      {
        "h": "Compare a single cue",
        "p": [
          "Ask who checks the access door, moves the product backstage, tests the sightlines and calls the reveal. A proposal should name the people responsible and the rehearsal slot."
        ]
      },
      {
        "h": "Check the handover",
        "p": [
          "Request an anonymised run sheet, a recent comparable build and a breakdown of exclusions. Agree how your client will see design changes and who can approve revisions."
        ]
      }
    ],
    "services": [
      "conferences",
      "gala-dinners"
    ],
    "cities": [
      "shanghai",
      "beijing"
    ],
    "cases": [
      "conference-100-shanghai",
      "gala-400-shanghai",
      "conference-1000-beijing"
    ]
  },
  {
    "id": "apac-conference-cities",
    "title": "Where to hold an APAC conference in China",
    "h1": "Where to hold an APAC conference in China",
    "metaTitle": "Where to hold an APAC conference in China | Stagency",
    "intro": "Compare Chinese cities for an APAC conference using flight schedules, meeting locations and time available for the evening programme. Then compare the hours left for the conference itself.",
    "metaDescription": "Shortlist cities by the one appointment or experience the delegates cannot miss.",
    "updated": "2026-12-30",
    "published": "2026-12-30",
    "image": "/assets/projects/conference-1000-beijing-1.jpg",
    "imageAlt": "Conference stage in Beijing",
    "blocks": [
      {
        "h": "Shanghai and Beijing",
        "p": [
          "For a partner meeting followed by a formal dinner, compare a hotel with a separate landmark venue in Shanghai. For a large Beijing plenary, check whether the ballroom can be reset for dinner the next day."
        ]
      },
      {
        "h": "Southern China",
        "p": [
          "For a Shenzhen product demonstration or Guangzhou supplier day, plot each visit before choosing the conference hotel. For Hangzhou or Chengdu, check actual delegate connections before promising a one-day programme."
        ]
      }
    ],
    "services": [
      "conferences",
      "gala-dinners"
    ],
    "cities": [
      "shanghai",
      "beijing"
    ],
    "cases": [
      "conference-100-shanghai",
      "gala-400-shanghai",
      "conference-1000-beijing"
    ]
  },
  {
    "id": "shanghai-or-guangzhou",
    "title": "Shanghai or Guangzhou for a corporate event?",
    "h1": "Shanghai or Guangzhou for a corporate event?",
    "metaTitle": "Shanghai or Guangzhou for a corporate event? | Stagency",
    "intro": "Choosing between Shanghai and Guangzhou for a corporate event? Weigh factory visits, transfer times and rehearsal access before booking. Map the guests, equipment and key appointments first.",
    "metaDescription": "A supplier visit can settle the city decision faster than a hotel comparison.",
    "updated": "2026-12-30",
    "published": "2026-12-30",
    "image": "/assets/projects/gala-400-shanghai-3.jpg",
    "imageAlt": "Gala at Shanghai Exhibition Center",
    "blocks": [
      {
        "h": "Shanghai for a multi-venue programme",
        "p": [
          "Our 400-person programme paired 1933 Shanghai with a dinner at Shanghai Exhibition Center. For a similar brief, allow separate crews or enough time for the second venue to be ready before guests leave the first."
        ]
      },
      {
        "h": "Guangzhou for a factory visit",
        "p": [
          "For a visit to Foshan, get the factory gate address, access rules and group limits. Test the coach route at the planned time. During the Canton Fair, check availability before announcing dates."
        ]
      }
    ],
    "services": [
      "conferences",
      "gala-dinners"
    ],
    "cities": [
      "shanghai",
      "beijing"
    ],
    "cases": [
      "conference-100-shanghai",
      "gala-400-shanghai",
      "conference-1000-beijing"
    ]
  },
  {
    "id": "dealer-conference-china",
    "title": "Organising a dealer conference in China",
    "h1": "Organising a dealer conference in China",
    "metaTitle": "Organising a dealer conference in China | Stagency",
    "intro": "Plan a dealer conference in China with product demonstrations, private meeting rooms and a practical schedule for distributors. Plan the agenda around product access and market groups.",
    "metaDescription": "A distributor meeting needs space for private conversations as well as a main stage.",
    "updated": "2026-12-30",
    "published": "2026-12-30",
    "image": "/assets/projects/conference-1000-beijing-1.jpg",
    "imageAlt": "Conference stage in Beijing",
    "blocks": [
      {
        "h": "Design the rotations",
        "p": [
          "For 120 dealers and three demonstration stations, test groups of 40 against the viewing distance. If only 20 can see each demo, double the sessions or repeat the setup."
        ]
      },
      {
        "h": "Protect the evening",
        "p": [
          "Collect award names in advance. Set a deadline for spelling changes and reserve a rehearsal window for graphics, announcements and photography while delegates are in workshops."
        ]
      }
    ],
    "services": [
      "conferences",
      "gala-dinners"
    ],
    "cities": [
      "shanghai",
      "beijing"
    ],
    "cases": [
      "conference-100-shanghai",
      "gala-400-shanghai",
      "conference-1000-beijing"
    ]
  },
  {
    "id": "annual-dinner-china",
    "title": "Planning a corporate Dinner & Dance in China",
    "h1": "Planning a corporate Dinner & Dance in China",
    "metaTitle": "Planning a corporate Dinner & Dance in China | Stagency",
    "intro": "Plan a company annual dinner in China for a Southeast Asian team, from awards and entertainment to rehearsals and dinner service. Build one running order for service and stage cues.",
    "metaDescription": "For Singapore and Malaysian teams, an annual dinner often combines awards, entertainment and dancing.",
    "updated": "2026-12-30",
    "published": "2026-12-30",
    "image": "/assets/projects/gala-400-shanghai-3.jpg",
    "imageAlt": "Gala at Shanghai Exhibition Center",
    "blocks": [
      {
        "h": "Start with table positions",
        "p": [
          "Mark the stage approach, dance floor and service aisles on one plan. Check visibility from the furthest tables and keep the photographer clear of serving routes."
        ]
      },
      {
        "h": "Rehearse one award",
        "p": [
          "Time a walk from the back table, the presentation, a photograph and the return trip. Multiply by the number of recipients and leave a margin before the next course."
        ]
      }
    ],
    "services": [
      "conferences",
      "gala-dinners"
    ],
    "cities": [
      "shanghai",
      "beijing"
    ],
    "cases": [
      "conference-100-shanghai",
      "gala-400-shanghai",
      "conference-1000-beijing"
    ]
  }
,
  {
    id: "how-to-plan-a-corporate-event-in-china",
    title: "How to plan a corporate event in China",
    published: "2026-12-01",
    updated: "2026-12-01",
    metaTitle: "How to Plan a Corporate Event in China: Timeline | Stagency",
    metaDescription: "A month-by-month timeline for foreign companies planning a gala, conference or incentive event in China, plus the things they most often miss.",
    h1: "How to plan a corporate event in China: a timeline for foreign companies",
    intro: "Planning an event in China from abroad works best backwards from the date. Here is the timeline we use for galas, conferences and incentive programmes of 100 to 1,000+ guests, plus the things foreign companies most often miss.",
    image: "/assets/content/crew-building-gala-set.jpg",
    imageAlt: "Crew laying the stage floor and building a giant fan set for a gala dinner",
    blocks: [
      {
        h: "Six months or more before: set the frame",
        p: [
          "Agree what the event must achieve, who the guests are, the format and two or three possible date windows. Check those dates against Chinese public holidays and major trade fairs, which fill hotels (see our guide to the best months for events in China).",
          "Shortlist one or two cities and bring in a local production team early. A producer who knows the venues can tell you in a day which ideas are easy, which need permits and which won't work, and that saves weeks of back-and-forth.",
        ],
      },
      {
        h: "Four to six months before: venue, concept and programme",
        p: [
          "Visit or video-tour the shortlisted venues, then lock the venue and dates with a signed contract. In parallel, develop the concept: the look, the guest journey and the key moments, with 3D visuals if your stakeholders need to sign off on the same picture.",
          "Ask each venue to confirm access times for setup, rehearsals and dismantling in writing.",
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
          "Set-up usually starts one or two days before, depending on the venue. Plan a technical rehearsal and, for galas, a full run-through with performers. On the night, a show caller keeps every cue on time while the producer looks after you and your guests. Afterwards come load-out and final invoices.",
        ],
      },
      {
        h: "What foreign companies often miss",
        p: ["A few things catch out even experienced planners:"],
        list: [
          "Many foreign apps, including Google services and WhatsApp, don't work on mainland networks without international roaming or a VPN. Set up WeChat groups for guest communication.",
          "Confirm the loading dock schedule with the venue before booking deliveries.",
          "Any map shown on screens or in print must follow China's official map rules. Use an approved standard map.",
          "Public advertising rules restrict superlatives such as \"best\" or \"No. 1\" on public-facing signage.",
          "Bringing equipment or printed materials into China needs customs paperwork. Sourcing locally is often faster.",
        ],
      },
    ],
    services: ["gala-dinners", "conferences", "events"],
    cities: ["shanghai", "beijing", "shenzhen-hong-kong"],
    cases: ["gala-1000-beijing", "conference-1000-beijing", "great-wall-gala-beijing"],
  },
  {
    id: "event-venues-shanghai",
    title: "How to choose an event venue in Shanghai",
    published: "2026-12-01",
    updated: "2026-12-03",
    metaTitle: "Shanghai Event Venues for Galas & Conferences | Stagency",
    metaDescription: "Where to hold a corporate gala, conference or reception in Shanghai: heritage buildings, art spaces, hotels, river cruises and convention centres.",
    h1: "How to choose an event venue in Shanghai",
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
          "Five-star hotel ballrooms in Puxi and Pudong are the easiest choice for large galas and plenary sessions: weather-proof, with kitchens, rigging and staff on site. For several hundred guests, landmark halls such as the Shanghai Exhibition Center offer more space and character; we produced a gala dinner for 400 there. The National Exhibition and Convention Center in Qingpu hosts the city's biggest trade fairs.",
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
    venues: ["shanghai"],
  },
  {
    id: "unique-event-venues-beijing",
    title: "Planning an event at Beijing's unique venues",
    published: "2026-12-01",
    updated: "2026-12-03",
    metaTitle: "Unique Beijing Event Venues: Rooftops to the Great Wall | Stagency",
    metaDescription: "Unusual venues for corporate events in Beijing: the Great Wall, skyline rooftops, art districts, courtyards and large-scale sites, and what each involves.",
    h1: "Planning an event at Beijing's unique venues, from rooftops to the Great Wall",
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
        h: "Large-scale events",
        p: [
          "Unique doesn't have to mean small: industrial sites such as Shougang Park, art districts and the city's big hotel ballrooms can take productions for thousands. We've produced a gala dinner for 1,000 guests and a conference for 1,000 delegates in Beijing.",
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
          "Avoid National Day Golden Week in early October, when sites are crowded.",
        ],
      },
    ],
    services: ["gala-dinners", "events", "conferences"],
    cities: ["beijing"],
    cases: ["great-wall-gala-beijing", "event-80th-floor-beijing", "skyline-party-beijing"],
    venues: ["beijing"],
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
          "During these weeks, hotels and attractions are crowded, transport is busy and many suppliers and factories slow down or close, especially around the Spring Festival. Some weekends before or after the holidays become working days.",
        ],
      },
      {
        h: "Trade fairs that fill hotels",
        p: ["Large fairs increase demand for hotels and venues in their cities:"],
        list: [
          "Canton Fair, Guangzhou: two sessions every year, mid-April to early May and mid-October to early November.",
          "Auto Shanghai 2027: 25 April to 2 May 2027 at the National Exhibition and Convention Center.",
          "China International Import Expo, Shanghai: every November.",
        ],
      },
      {
        h: "Indoor events are flexible",
        p: [
          "Conferences and ballroom galas can run any month, as long as you avoid the holiday weeks and big trade fairs. Winter can even be an advantage: outside the festive season there is often more availability at popular venues.",
          "Outdoor and heritage-site events are where the season really matters. Plan them for spring or autumn, and always with a weather back-up.",
        ],
      },
    ],
    services: ["gala-dinners", "conferences", "events"],
    cities: ["beijing", "shanghai", "shenzhen-hong-kong"],
    cases: ["wild-dining-yangshuo", "great-wall-gala-beijing", "gala-40-hongkong"],
  },
  {
    id: "event-agency-vs-dmc-china",
    title: "Event agency vs DMC in China",
    published: "2026-12-04",
    updated: "2026-12-04",
    metaTitle: "Event Agency vs DMC in China: Which Do You Need? | Stagency",
    metaDescription: "The difference between an event agency and a DMC in China, when you need each, and how one group can cover production, travel and logistics.",
    h1: "Event agency vs DMC in China: which do you need?",
    intro: "Foreign companies planning a trip or an event in China usually meet two kinds of partner: event agencies and DMCs. They do different jobs, and many programmes need both. Here is how to tell which one you need.",
    image: "/assets/content/crew-plating-gala-dinner.jpg",
    imageAlt: "Catering team plating dishes for a gala dinner",
    blocks: [
      {
        h: "What an event agency does",
        p: ["An event agency creates and runs the event itself: the concept, the venue and its look, staging, lighting, sound and screens, shows and entertainment, branding and the team that runs the day. If guests will watch, eat, listen or celebrate somewhere, that part is the agency's job."],
      },
      {
        h: "What a DMC does",
        p: ["A DMC (destination management company) handles the trip around the event: flights, hotels, transfers, visa support, excursions, restaurants and guides. DMCs are strong on logistics and local knowledge, but many are not set up to produce a large stage show or a conference to an international standard."],
      },
      {
        h: "When you need which",
        p: ["A useful rule of thumb:"],
        list: [
          "A conference, gala dinner, launch or party for guests already in China: an event agency.",
          "A group trip, incentive tour or business delegation without a big event: a DMC.",
          "An incentive programme or congress with travel and a gala, conference or show: both, working to one plan.",
        ],
      },
      {
        h: "Our model: one group, two teams",
        p: [
          "Stagency China is the event production team of New Imagination DMC Group China. We produce the events: concept, venues, stage, AV, shows and on-site crew. New Imagination handles flights, hotels and visa support.",
          "Because both teams work in the same group, the programme is planned once: arrival times match the run of show, transfers match the venue, and there is no gap between the trip and the event.",
        ],
      },
      {
        h: "Questions to ask any partner",
        p: ["Whichever partner you choose, check:"],
        list: [
          "Do they have their own team in the city where your event takes place?",
          "Can they show cases of similar size and format?",
          "Who coordinates the venue and technical suppliers?",
          "Who speaks your language on site, and who talks to the venue and suppliers?",
          "Who handles permits and the venue's rules?",
        ],
      },
    ],
    services: ["events", "gala-dinners", "conferences"],
    cities: ["shanghai", "beijing", "shenzhen-hong-kong"],
    cases: ["great-wall-gala-beijing", "conference-1000-beijing", "wild-dining-yangshuo"],
  },
  {
    id: "china-event-brief-checklist",
    title: "China event brief checklist",
    published: "2026-12-04",
    updated: "2026-12-04",
    metaTitle: "China Event Brief Checklist: What to Send an Agency | Stagency",
    metaDescription: "What to include in an event brief for China: goals, guests, dates, programme, production, travel and approvals. A checklist for planners.",
    h1: "China event brief checklist: what to send your event agency",
    intro: "A good brief saves weeks. It lets an agency come back with the right venues, a realistic schedule and a production plan instead of a list of questions. Here is what to include, even if some answers are still rough.",
    image: "/assets/content/ballroom-stage-lighting-led.jpg",
    imageAlt: "Ballroom with a lit stage and LED screens ready for a corporate event",
    blocks: [
      {
        h: "Goals and guests",
        p: ["Start with why the event exists and who it is for:"],
        list: ["What the event must achieve: reward, launch, train, celebrate, sell", "Who the guests are: staff, partners, clients, media", "Approximate number of guests and their nationalities", "Languages needed on stage and on site"],
      },
      {
        h: "Dates, city and venue",
        p: ["These three shape everything else:"],
        list: ["Preferred dates and any flexibility", "City or region, or 'open to suggestions'", "Venue preferences and access requirements", "Any dates to avoid, such as Chinese public holidays or major trade fairs"],
      },
      {
        h: "Format and programme",
        p: ["Describe the shape of the event:"],
        list: ["Format: gala dinner, conference, launch, party, incentive programme", "Key moments: speeches, awards, reveal, show", "Venue style: hotel, heritage site, rooftop, art space, outdoors", "Entertainment: Chinese cultural shows, DJ, live music, host"],
      },
      {
        h: "Production and branding",
        p: ["List what you already know you need:"],
        list: ["Stage, LED screens, lighting and sound", "Branding, signage and printed materials", "Live streaming, photo and video", "Your brand guidelines and any files you will supply"],
      },
      {
        h: "Travel, approvals and decisions",
        p: ["Finally, the practical side:"],
        list: ["Flights, hotels, transfers and visa support, if needed", "Rules from your company: compliance, procurement, insurance", "Who approves the concept and programme, and by when", "How you would like to communicate: email, WhatsApp, Telegram or WeChat"],
      },
    ],
    services: ["events", "gala-dinners", "conferences"],
    cities: ["shanghai", "beijing", "shenzhen-hong-kong"],
    cases: ["gala-1000-beijing", "conference-100-shanghai", "gala-40-hongkong"],
  },
  {
    id: "product-launch-china",
    title: "How to organise a product launch in China",
    published: "2026-12-04",
    updated: "2026-12-04",
    metaTitle: "How to Organise a Product Launch Event in China | Stagency",
    metaDescription: "Planning a product launch in China: the reveal, venue, advertising rules, media and livestreams, timeline and production. A guide for foreign brands.",
    h1: "How to organise a product launch event in China",
    intro: "A launch in China has to work twice: for the guests in the room and for everyone watching online. Here is how foreign brands plan a launch that lands with both.",
    image: "/assets/content/kinetic-light-installation.jpg",
    imageAlt: "Kinetic light installation above a dance floor at an evening event",
    blocks: [
      {
        h: "Build the event around one moment",
        p: ["Every strong launch has a single reveal that guests will film and share: a curtain drop, a light show, a product rising from the stage. Decide that moment first, then design the venue, programme and lighting around it."],
      },
      {
        h: "Choose a venue that tells the story",
        p: ["Art museums, rooftops, industrial spaces and heritage buildings often say more about a product than a ballroom. Check early whether the venue allows the build, the noise level and the guest numbers you need, and how long you have for set-up."],
      },
      {
        h: "Know the advertising rules",
        p: ["China's advertising law restricts superlatives such as \"best\" or \"No. 1\" in public-facing materials, and maps must follow official standards. Large public events and foreign performers can need approvals, so plan these months ahead."],
      },
      {
        h: "Plan for media and livestreams",
        p: ["Chinese audiences follow launches on WeChat, RedNote (Xiaohongshu), Douyin and Weibo. Plan a press area, interview spots and a livestream with a stable connection and a Chinese-language host, and prepare content in Chinese before the day."],
      },
      {
        h: "Timeline",
        p: ["A typical launch schedule:"],
        list: ["3–4 months before: concept, reveal moment, venue and schedule", "2–3 months before: approvals, production drawings, guest list and media plan", "4–6 weeks before: content, invitations, run of show", "Event week: build, technical rehearsal, full run-through"],
      },
    ],
    services: ["launch-events", "events", "av-technical", "shows-entertainment"],
    cities: ["shanghai", "beijing", "shenzhen-hong-kong"],
    cases: ["skyline-party-beijing", "event-80th-floor-beijing", "conference-250-beijing"],
  },
  {
    id: "canton-fair-exhibition-stand",
    title: "Exhibition stand at the Canton Fair",
    published: "2026-12-04",
    updated: "2026-12-04",
    metaTitle: "Canton Fair 2027 Exhibition Stand: Design & Build | Stagency",
    metaDescription: "How to prepare a stand at the Canton Fair 2027 in Guangzhou: dates, design and build, the fair's rules, timing, staff and buyer dinners.",
    h1: "Exhibition stand at the Canton Fair: design, build and timing",
    intro: "The Canton Fair is China's largest trade fair, and competition for buyers' attention is intense. Here is how to prepare a stand that stands out in the aisle, and what to plan around it.",
    image: "/assets/TB1.jpg",
    imageAlt: "3D visual of a compact exhibition stand built around a product",
    blocks: [
      {
        h: "2027 dates",
        p: ["The spring session, the 141st, runs from 15 April to 5 May 2027 in Guangzhou in three phases; phase one is 15–19 April. The autumn session usually runs from mid-October to early November. Choose the phase that matches your product category."],
      },
      {
        h: "Design that works in the aisle",
        p: ["At the fair, a stand has seconds to stop a buyer. We design around the product: graphics that read from a distance, light on the key samples, a space to talk and room for demonstrations."],
      },
      {
        h: "Rules, build and timing",
        p: ["The fair has its own rules for custom stands: height, materials, drawings and submission deadlines. We design, prepare the drawings, build the stand, install it and take it down to these rules. Allow three to four months for design and preparation."],
      },
      {
        h: "Space, staff and dinners in Guangzhou",
        p: ["We help book space, advise on preparation and provide stand staff and interpreters. During the fair we can host a dinner for buyers and dealers or a private presentation. New Imagination DMC Group China handles flights, hotels and visa support for your team."],
      },
    ],
    services: ["exhibition-stands", "events"],
    cities: ["shenzhen-hong-kong"],
    cases: ["timber-booth", "tech-lounge", "tech-pavilion"],
  },
  {
    id: "ciie-exhibition-stand",
    title: "Exhibition stand at CIIE Shanghai",
    published: "2026-12-04",
    updated: "2026-12-04",
    metaTitle: "CIIE Shanghai Exhibition Stand: Design & Build | Stagency",
    metaDescription: "Exhibiting at the China International Import Expo (CIIE) in Shanghai: timing, stand and pavilion design and build, rules, staff and partner receptions.",
    h1: "Exhibition stand at CIIE Shanghai",
    intro: "The China International Import Expo (CIIE) is where foreign companies show their products to the Chinese market. Here is how to prepare your stand and the programme around it.",
    image: "/assets/MF_2.jpg",
    imageAlt: "3D visual of a technology pavilion with screens and demo zones",
    blocks: [
      {
        h: "When and where",
        p: ["CIIE takes place at the National Exhibition and Convention Center (NECC) in Shanghai's Hongqiao district. From 2019 to 2026 it ran from 5 to 10 November; the 10th edition is in 2027, and the organisers announce dates in advance."],
      },
      {
        h: "Timing",
        p: ["Space at CIIE is allocated long before the show, and many companies sign up for the next edition during the current one. Allow four to six months for stand design and approval. We can help with booking space and the paperwork."],
      },
      {
        h: "A stand for the Chinese market",
        p: ["CIIE visitors are buyers, distributors and media. The stand has to explain the product quickly: demo zones, screens, meeting rooms and a place for signings. We check all texts and graphics against China's advertising rules, then build, install and dismantle the stand."],
      },
      {
        h: "Receptions during the expo",
        p: ["Early November brings many business visitors to Shanghai. It is a good moment for a partner dinner, a launch or a reception, on a rooftop facing the Bund or in a heritage building."],
      },
    ],
    services: ["exhibition-stands", "events", "gala-dinners"],
    cities: ["shanghai"],
    cases: ["tech-pavilion", "gala-400-shanghai", "conference-400-shanghai"],
    venues: ["shanghai"],
  },
];

export const guideById = (id: string) => GUIDES.find((g) => g.id === id);
