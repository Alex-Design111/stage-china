import type { Guide } from "./types";

export const singapore = "china-events-for-singapore-agencies";
export const apac = "apac-corporate-events-china";
export const regionalLinks = [
  {label:"Singapore agency partnerships",path:"/"+singapore},
  {label:"APAC corporate events",path:"/"+apac}
];
export const regionalPages: Guide[] = [
  {
    id: singapore, title:"China production for Singapore agencies",
    metaTitle:"China Event Production Partner for Singapore Agencies | Stagency",
    metaDescription:"Planning a client event in China from Singapore? Get a production plan, venue checks and an English-speaking producer on site in China.",
    h1:"China event production for Singapore agencies",
    intro:"You lead the client presentation in Singapore. Our Shanghai producers check the venue, plan the build and run the show in China. Send a pitch outline or a finished production brief.",
    image:"/assets/projects/conference-100-shanghai-1.jpg", imageAlt:"Branded partner conference for 100 delegates in Shanghai",
    blocks:[
      {h:"Preparing a pitch",p:["Start with the audience, date window, city and format. Flag the elements your client has already approved. For a stage reveal, for example, the first checks are ceiling clearance, access for the set and time in the room before rehearsal.","Ask for the venue, build, AV, staffing and optional show elements on separate lines. That lets you compare two concepts on the same basis before presenting them."]},
      {h:"Already have a design?",p:["Share the latest floor plan, stage dimensions, screen content format and technical rider. We check them against the venue and identify any local substitutions for approval before fabrication.","Singapore and Shanghai are in the same time zone. A single schedule can cover design sign-off in Singapore, technical checks in China and the rehearsal call."]},
      {h:"Who speaks to your client?",p:["Your agency keeps the client relationship. Choose one person to approve changes, tell us who may join client calls and agree how the local crew should introduce themselves. For white-label event production, confirm branding and confidentiality requirements before sharing sensitive files."]},
      {h:"What should the handover cover?",p:["For a Shanghai partner summit, separate the stage package from delegate services. Assign registration, speaker files, walk-on music and last-minute name changes to specific people. At rehearsal, run the opening sequence with the show caller and the person approving cues."]}],
    services:["conferences","av-technical","gala-dinners"],cities:["shanghai","beijing"],cases:["conference-100-shanghai","great-wall-gala-beijing","conference-1000-beijing"]
  },
  {
    id: apac, title:"APAC conferences and corporate events",
    metaTitle:"APAC Corporate Events & Conferences in China | Stagency",
    metaDescription:"Plan an APAC sales kick-off, dealer conference or incentive gala in China. Compare destinations and see a three-day Shanghai programme for regional teams.",
    h1:"Corporate events in China for APAC teams",
    intro:"Bringing teams together from Singapore, Malaysia, Indonesia, Thailand, Vietnam or the Philippines? We plan regional conferences, distributor meetings and incentive events around where your delegates need to be.",
    image:"/assets/projects/gala-400-shanghai-3.jpg",imageAlt:"Shanghai Exhibition Center set for a corporate gala",
    blocks:[
      {h:"Shanghai or Guangzhou?",p:["Choose Shanghai for a conference paired with a landmark dinner or a visit in the Yangtze River Delta. For a supplier programme around Foshan, start with Guangzhou and check factory access before choosing a hotel.","If the group has one evening together, compare transfer times at the actual event hour. A nearby ballroom may give you an extra hour for awards."]},
      {h:"A dealer conference in China",p:["For a regional sales kick-off, put the keynote and product demonstration before the breakouts. Give distributors separate rooms for market discussions and keep one demonstration area open for repeat visits.","For a factory opening, plan viewing positions, guest access and photography permissions with the site manager before setting the ceremony layout."]},
      {h:"Three days in Shanghai",p:["Example programme for a regional leadership meeting"],list:["Day 1 · Staggered arrivals, registration and a welcome reception at the hotel.","Day 2 · Morning plenary, market workshops and a recognition dinner at Shanghai Exhibition Center.","Day 3 · A prearranged site visit or executive meetings, with a separate plan for early departures."]},
      {h:"Annual dinner and awards",p:["For a Singapore or Malaysian Dinner & Dance programme, send the awards list, meal requirements and entertainment brief together. Plan a route to the stage for each table and rehearse the names, screen graphics and photo cues in order."]}],
    services:["conferences","events","gala-dinners"],cities:["shanghai","shenzhen-hong-kong"],cases:["gala-400-shanghai","conference-1000-beijing","conference-100-shanghai"]
  }
].map(page=>({...page,updated:"2026-12-30",published:"2026-12-30"}));
export const regionalById = (id:string) => regionalPages.find(p=>p.id===id);
