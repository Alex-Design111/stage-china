export type Page = "home" | "portfolio" | "case" | "careers" | "team" | "services" | "service" | "city" | "support" | "guides" | "guide" | "venues" | "venue" | "thanks" | "market";

export type CaseItem = {
  id: string;
  title: string;
  sub: string;
  tag: "Event" | "Booth";
  story?: { brief: string; idea: string; result: string; guests?: string };
};

export const C = {
  nav: {
    // Top menu: real pages. "cities" opens the drop-down with the three city pages.
    links: [
      { label: "Services", path: "/services" },
      { label: "Cases", path: "/portfolio" },
      { label: "Cities", path: "cities" },
      { label: "Agency partners", path: "/event-support-china" },
      { label: "Team", path: "/team" },
    ],
    // Footer "Explore" column: home sections and main pages
    explore: [
      { label: "Who we are", path: "/#who-we-are" },
      { label: "Services", path: "/services" },
      { label: "Cases", path: "/portfolio" },
      { label: "Team", path: "/team" },
      { label: "Careers", path: "/careers" },
      { label: "Guides", path: "/guides" },
      { label: "Venues", path: "/venues" },
      { label: "Contact", path: "/#contact" },
    ],
    cta: "Start a project",
  },

  hero: {
    slogan: "WE STAGE YOUR VISION",
    cta: "Start a project",
    ctaSecondary: "See our cases",
    reel: { ready: true, label: "Watch promo", url: "/assets/stagency-showreel.mp4", poster: "/assets/stagency-showreel.jpg" },
  },

  // Figures from the Stagency China Credentials 2026 deck; team size = people on the Team page (2 leaders + 16 office staff)
  stats: {
    ready: true,
    items: [
      { value: "100+", label: "Events delivered" },
      { value: "4", label: "Offices in China" },
      { value: "18", label: "Team members" },
      { value: "1,000", label: "Guests at our largest event" },
    ],
  },

  whatWeDo: {
    headline: "What we do",
    intro: "Three formats, each one built from scratch for your guests.",
    // shown centred along the bottom of the welcome screen
    heroLine: "Shanghai-based producers for international companies and event agencies",
    items: [
      {
        title: "Conferences",
        service: "conferences",
        body: "Partner summits and corporate conferences for 50 to 1,000+ delegates. Stage, AV, interpretation and delegate logistics in one plan.",
        image: "/assets/projects/conference-400-shanghai-1.jpg",
        alt: "Conference audience under a domed steel roof with blue stage lighting",
      },
      {
        title: "Gala dinners",
        service: "gala-dinners",
        body: "From a table on the Great Wall to a ballroom for 1,000 guests and more. Décor, show programme, catering and the whole night produced end to end.",
        image: "/assets/projects/gala-400-shanghai-2.jpg",
        alt: "Long candlelit gala tables in a colonnaded hall",
      },
      {
        title: "Events",
        service: "events",
        body: "Team activities, cultural experiences, outdoor dinners and brand activations in places your guests won't expect.",
        image: "/assets/projects/wild-dining-yangshuo-6.jpg",
        alt: "Outdoor dinner tables under chandelier arches set among the karst peaks of Yangshuo",
      },
      {
        title: "Launches",
        service: "launch-events",
        body: "Product presentations, brand introductions and launch ceremonies in China.",
        image: "/assets/content/kinetic-light-installation.jpg",
        alt: "Suspended rings of pink and blue light above a Beijing event",
      },
    ],
    extra: {
      title: "Planning something truly outstanding? We'll build it.",
      body: "A launch, a show or a night no one has done before. We'll build it.",
      cta: "Tell us your idea",
    },
    secondary: "We also design and build exhibition stands and pavilions for China's trade fairs.",
    secondaryLink: "See stand projects",
  },

  whoWeAre: {
    image: "/assets/who-we-are-team.jpg",
    imageAlt: "The Stagency China team on stage at the Great Wall gala dinner in Beijing",
    headline: "Event production\nwith a DMC behind it",
    body: [
      "Stagency China is the event production team of New Imagination DMC Group China, a destination management company based in Shanghai.",
      "Our Shanghai producers work directly with your team from the first venue visit through rehearsals and show day.",
    ],
    lead: "We’re the event production team of New Imagination DMC Group China. Your producer coordinates the venue, stage, technical crew and guest logistics from the first site visit to the final rehearsal and show.",
    // the part of the lead that links to the parent company
    leadLink: "New Imagination DMC Group China",
    advantages: [
      {
        title: "Full DMC support",
        short: "Production and destination management under one roof.",
        body: "Production and destination management under one roof. No hand-offs between agencies, no gaps between the stage and the hotel.",
      },
      {
        title: "We speak your language",
        short: "English, Russian, Italian and Chinese.",
        // links to the Russian and Italian pages, shown under the text
        links: [{ label: "Русская версия", path: "/ru", lang: "ru" }, { label: "Versione italiana", path: "/it", lang: "it" }],
        body: "Our team works in English, Russian, Italian and Chinese, with one producer as your main contact.",
      },
      {
        title: "Direct supplier network",
        short: "Local production teams across China.",
        body: "Long-standing relationships with China's AV, staging, décor and production suppliers help us coordinate tight production schedules.",
      },
      {
        title: "Every format, every scale",
        short: "Not limited by scale: from private dinners to 1,000+ guests.",
        body: "We're not limited by scale. From a private dinner to galas and conferences for 1,000 guests and more, every event gets the same care.",
      },
    ],
  },

  audiences: {
    headline: "Who we work with",
    items: [
      {
        title: "Companies",
        body: "Leadership summits, partner conferences, incentive trips and celebrations for companies bringing their people to China.",
      },
      {
        title: "Event agencies",
        body: "A reliable local partner for agencies abroad. We produce your client's event in China and keep you in control at every step.",
      },
      {
        title: "Associations",
        body: "Congresses, member meetings and delegations, with venues, accommodation and delegate logistics handled for you.",
      },
    ],
  },

  process: {
    headline: "How we work",
    intro: "Five steps, one team, no hand-offs.",
    steps: [
      { title: "Brief", body: "We start with your people and your goals, not a template. A call, a brief and the right questions." },
      { title: "Concept", body: "Ideas, venues and a production plan. You see the event before anything is built." },
      { title: "Production", body: "Stage, AV, décor, artists, hotels and transfers, from suppliers we know and check before every job." },
      { title: "Show day", body: "A technical rehearsal, a backup plan for weather and power, and our producers on site until the last guest leaves." },
      { title: "Wrap-up", body: "Photos, video and a final report. Then we're ready for the next one." },
    ],
  },

  services: {
    headline: "Our services",
    cta: "All services",
    intro: "Everything a live event in China needs, from the first sketch to the last cue.",
    extra: {
      title: "Need something that isn't on the list? We'll find a way.",
      body: "If it can be built, booked or brought to China, we'll find a way.",
      cta: "Tell us your idea",
    },
    groups: [
      {
        title: "Planning & consulting",
        intro: "From the right city and date to every approval.",
        items: [
          { name: "Destination and venue consulting" },
          { name: "Date and timing advice" },
          { name: "Venue sourcing and booking" },
          { name: "Permits and approvals" },
          { name: "Event security" },
          { name: "Scheduling and supplier management" },
        ],
      },
      {
        title: "Design & production",
        intro: "Spaces built around your brand and your guests.",
        items: [
          { name: "Event concept and theming" },
          { name: "Scenography and stage design" },
          { name: "3D visualisation on request" },
          { name: "Build and fabrication" },
          { name: "Venue setup and décor" },
          { name: "Photo zones and welcome areas" },
          { name: "Table setup and floral design" },
          { name: "Event branding and signage" },
          { name: "Gifts and souvenirs" },
          { name: "Exhibition stands" },
        ],
      },
      {
        title: "AV & technical",
        intro: "Sound, light and show technology, with engineers on site.",
        items: [
          { name: "Sound, lighting and video" },
          { name: "LED screens and projection" },
          { name: "Technical planning" },
          { name: "Show control and direction" },
          { name: "Special effects" },
          { name: "Live streaming and hybrid events" },
          { name: "Guest registration system" },
          { name: "Photo, video and aftermovie" },
          { name: "On-site technical support" },
        ],
      },
      {
        title: "Shows & event staff",
        intro: "The people and moments your guests will talk about.",
        items: [
          { name: "Cultural shows and performances" },
          { name: "Bands, live music and DJs" },
          { name: "Robot and hi-tech shows" },
          { name: "Artists and talent booking" },
          { name: "MCs and hosts" },
          { name: "Hostesses and event staff" },
        ],
      },
    ],
  },

  // Each case can get an optional story shown in its gallery:
  //   story: { brief: "...", idea: "...", result: "...", guests: "250" }
  // Until a case has one, the gallery shows a placeholder in dev mode only.
  // Search-facing text on the home page (SEO plan, 1 Dec 2026)
  homeSeo: {
    h1: "Full-Service Event Agency in China",
    introTitle: "Event agency in China for production and management",
    intro: "Stagency China is an event management and production agency based in Shanghai. We help international companies and agencies deliver events across China. We plan, design, build and run gala dinners, conferences, launches, incentive events and exhibition stands in Shanghai, Beijing, Shenzhen, Hong Kong and across the country, with full DMC support from New Imagination DMC Group China for hotels, transport and programmes.",
    support: {
      title: "Event support for agencies and planners",
      body: "Planning an event in China from abroad? We're your production partner in China: venues, suppliers, permits, staging, AV and on-site crew, with one producer reporting to you in English, Russian or Italian.",
      cta: "Event support in China",
    },
    citiesTitle: "Where we work",
    faqTitle: "Questions",
    faq: [
      { q: "What does Stagency China do?", a: "We produce events in China for international companies: gala dinners, conferences, launches, incentive events and exhibition stands. One team handles planning, design, build, AV, shows and on-site crew." },
      { q: "Which cities do you work in?", a: "Our teams are based in Shanghai, Beijing, Shenzhen and Hong Kong, and we produce events wherever your programme goes in China, from Yangshuo to the Great Wall." },
      { q: "Can you work with our agency or DMC?", a: "Yes. Many projects come from agencies and planners abroad. We produce your design or ours, and report to you in your language at every step." },
      { q: "What size of events do you handle?", a: "We're not limited by scale: from private dinners to galas and conferences for 1,000 guests and more, with the same team and standards." },
      { q: "Which languages do you speak?", a: "Our team works in English, Russian, Italian and Chinese." },
    ],
  },

  cases: {
    headline: "Our cases",
    cta: "All cases",
    items: [
      { id: "great-wall-gala-beijing", title: "Great Wall Gala Dinner", sub: "Beijing, 250 guests, 2026", tag: "Event" },
      { id: "wild-dining-yangshuo", title: "Wild Gala Dinner", sub: "Yangshuo, 40 guests, 2025", tag: "Event" },
      { id: "gala-40-hongkong", title: "High-End Gala Dinner with Hong Kong Skyline", sub: "Hong Kong, 40 guests, 2026", tag: "Event" },
      { id: "gala-1000-beijing", title: "Gala Dinner for 1,000", sub: "Beijing, 2026", tag: "Event" },
      { id: "conference-250-beijing", title: "Conference with Laser Show", sub: "Beijing, 250 delegates, 2026", tag: "Event" },
      { id: "skyline-party-beijing", title: "Rooftop Party with Skyline Views", sub: "Beijing, 2026", tag: "Event" },
      { id: "gala-400-shanghai", title: "Gala Dinner at Shanghai Exhibition Center", sub: "Shanghai, 400 guests, 2025", tag: "Event" },
      { id: "conference-1000-beijing", title: "Conference for 1,000", sub: "Beijing, 2026", tag: "Event" },
      { id: "event-80th-floor-beijing", title: "Party on the 80th Floor", sub: "Beijing, 200 guests, 2026", tag: "Event" },
      { id: "dinner-200-beijing", title: "Themed Dinner", sub: "Beijing, 200 guests, 2026", tag: "Event" },
      { id: "conference-400-shanghai", title: "Conference in 1933 Venue", sub: "Shanghai, 400 delegates, 2025", tag: "Event" },
      { id: "conference-100-shanghai", title: "Partner Conference", sub: "Shanghai, 100 delegates, 2025", tag: "Event" },
      { id: "tech-pavilion", title: "Medical AI Pavilion", sub: "Shanghai, 260 m², 2024", tag: "Booth" },
      { id: "tech-lounge", title: "Tech Company Lounge", sub: "Beijing, 80 m², 2025", tag: "Booth" },
      { id: "timber-booth", title: "Timber Harvesting Booth", sub: "Shanghai, 50 m², 2026", tag: "Booth" },
    ] as CaseItem[],
  },

  // PLACEHOLDER — add logo files to /public/assets/clients/ (or sector names if under NDA), then set ready: true
  clients: {
    ready: false,
    headline: "Trusted by",
    logos: [
      { name: "Client 1", src: "" },
      { name: "Client 2", src: "" },
      { name: "Client 3", src: "" },
      { name: "Client 4", src: "" },
      { name: "Client 5", src: "" },
      { name: "Client 6", src: "" },
    ],
  },

  // Team page (/team). Names, roles and bios from the Stagency China Credentials 2026 deck
  team: {
    headline: "Our team",
    intro: "Producers, designers and project managers in four offices across China: Shanghai, Beijing, Shenzhen and Hong Kong. Every project is led by people you talk to directly.",
    leadershipLabel: "Leadership",
    leaders: [
      {
        name: "Dustin Chan", role: "CEO", photo: "/assets/team/dustin.jpg",
        sub: "Founder and General Manager, New Imagination DMC China", subLink: "New Imagination DMC China",
        bio: "A graduate in Tourism Management with more than a decade in destination management. Dustin leads New Imagination and curates Stagency China, an important part of the group, helping international guests discover China beyond the familiar.",
      },
      {
        name: "Alex Altenkov", role: "Creative Director", photo: "/assets/team/alex.jpg",
        sub: "Stagency China", subLink: "",
        bio: "Eight years in design, event production and creative direction. Alex pairs an artistic, creative vision with structured planning and project management, and knows both what foreign corporate clients expect and how China's local market works.",
      },
    ],
    offices: [
      {
        id: "shanghai", title: "Shanghai", tag: "Main office",
        intro: "Our main office and creative hub. The Shanghai team leads project management, event design, production and procurement for events in Shanghai and East China.",
        people: [
          { name: "Linlin", full: "Linlin Li", role: "Digital Marketing Manager", photo: "/assets/team/linlin.jpg" },
          { name: "Morgan", full: "Morgan Xia", role: "Project Manager", photo: "/assets/team/morgan.jpg" },
          { name: "Sara", full: "Sara Ferrante", role: "Event Design Coordinator", photo: "/assets/team/sara.jpg" },
          { name: "Veronica", full: "Veronica", role: "Vendor & Production Manager", photo: "/assets/team/veronica.jpg" },
          { name: "Wyatt", full: "Wyatt Li", role: "Procurement Manager", photo: "/assets/team/wyatt.jpg" },
        ],
      },
      {
        id: "beijing", title: "Beijing", tag: "Beijing office",
        intro: "Our team in the capital, covering North China: project management, tech and AV, event design, logistics and procurement, from city ballrooms to the Great Wall.",
        people: [
          { name: "Aaron", full: "Aaron Luo", role: "Event Design Coordinator", photo: "/assets/team/aaron.jpg" },
          { name: "Alexey", full: "Alexey Stalberg", role: "Project Manager", photo: "/assets/team/alexey.jpg" },
          { name: "Camila", full: "Camila Zhang", role: "Logistics & Transportation Manager", photo: "/assets/team/camila.jpg" },
          { name: "Clara", full: "Clara Li", role: "Vendor & Production Manager", photo: "/assets/team/clara.jpg" },
          { name: "Elio", full: "Elio", role: "Tech & AV Specialist", photo: "/assets/team/elio.jpg" },
          { name: "Tina", full: "Tina Yang", role: "Procurement Coordinator", photo: "/assets/team/tina.jpg" },
        ],
      },
      {
        id: "southern-china", title: "Shenzhen & Hong Kong", tag: "Greater Bay Area",
        intro: "Based in Shenzhen and Hong Kong, covering the Greater Bay Area: Hong Kong, Macau, Shenzhen and Guangzhou. Local team members speak Cantonese. Project management, event design, production and logistics.",
        people: [
          { name: "Icey", full: "Icey Huang", role: "Vendor & Production Manager", photo: "/assets/team/icey.jpg" },
          { name: "Louis", full: "Louis Lin", role: "Senior Manager", photo: "/assets/team/louis.jpg" },
          { name: "Lucas", full: "Lucas Lin", role: "Event Design Coordinator", photo: "/assets/team/lucas.jpg" },
          { name: "Riva", full: "Riva Li", role: "Junior Project Manager", photo: "/assets/team/riva.jpg" },
          { name: "Wendy", full: "Wendy", role: "Logistics & Transportation Coordinator", photo: "/assets/team/wendy.jpg" },
        ],
      },
    ],
    meetLabel: "Meet the team",
  },

  portfolioPage: {
    back: "Home",
    headline: "Our cases",
    sub: "Gala dinners, conferences, activities and exhibition stands delivered for international clients.",
  },

  ending: {
    headline: "Let's stage\nyour vision",
    sub: "Tell us the city, the date and how many guests you expect. We'll come back with ideas and next steps.",
    cta: "stagency@newimaginationdmc.com",
    ctaLabel: "Write to us",
    mailto: "mailto:stagency@newimaginationdmc.com?subject=" + encodeURIComponent("Event in China") + "&body=" + encodeURIComponent("Hello Stagency team,\n\nCity:\nDates:\nNumber of guests:\nFormat (gala dinner, conference, event...):\n\nAbout the event:\n"),
    briefCta: "Send your brief",
    briefCtaLabel: "Takes a minute",
    orEmail: "Or email us at",
    form: {
      title: "Tell us about your event",
      intro: "Still exploring ideas? Share what you know so far. Only your name and email are required.",
      fields: {
        name: "Your name",
        email: "Work email",
        company: "Company",
        phone: "WhatsApp, WeChat or phone",
        city: "City",
        dates: "Dates",
        guests: "Number of guests",
        format: "Format",
        budget: "Budget range",
        message: "About the event",
      },
      formats: ["Gala dinner", "Conference", "Launch event or product presentation", "Event or activity", "Exhibition stand", "Agency partnership", "Something else"],

      budgets: ["Under US$30,000", "US$30,000–100,000", "US$100,000–300,000", "Over US$300,000", "Not sure yet"],
      submit: "Send brief",
      sending: "Sending…",
      sentTitle: "Thank you, your brief is with us.",
      required: "* required",
      sentBody: "We'll contact you soon. If it's urgent, email us at stagency@newimaginationdmc.com.",
      error: "Something went wrong and the brief wasn't sent. Please email us instead:",
      close: "Close",
    },
    photo: "/assets/projects/wild-dining-yangshuo-1.jpg",
    photoAlt: "Long tables under chandeliers at dusk among Yangshuo's karst mountains",
    contacts: [
      { label: "Email", value: "stagency@newimaginationdmc.com", href: "mailto:stagency@newimaginationdmc.com?subject=Project%20inquiry" },
      { label: "Phone", value: "+86 130 7415 6537", href: "tel:+8613074156537" },
      { label: "Office", value: "Room 3422, 34th Floor, Block A, Zhongyi Building, 580 Nanjing West Road, Jing'an District, Shanghai" },
    ],
  },

  newImaginationUrl: "https://www.newimaginationdmc.com",

  footer: {
    tagline: "We stage your vision",
    socials: {
      ready: true,
      links: [
        { name: "Instagram", url: "https://www.instagram.com/stagencychina/" },
        { name: "LinkedIn", url: "https://www.linkedin.com/company/stagencychina/" },
      ],
    },
    // Messenger buttons in the footer. WeChat has no web link, so its button shows how to add us.
    messengers: {
      whatsapp: "https://wa.me/79375233037",
      telegram: "https://t.me/+79375233037",
      // the QR code's own link opens the add-contact screen in WeChat on phones
      wechat: { qr: "/assets/wechat-qr.png", link: "https://u.wechat.com/MOM82Qpt-dPSQkyopEDoTwE?s=2" },
    },
    dmc: "Part of New Imagination DMC Group China",
    legal: "© 2026 Stagency China by New Imagination DMC Group China. All rights reserved.",
  },
};

export type ContentType = typeof C;
