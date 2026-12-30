// Case page text. Written from the photos and basic facts, ready to be replaced with
// real stories (brief, client sector, numbers, quote) as they become available.
export type CaseStory = {
  format: string;
  overview: string[];
  scope: string[];
  services: string[];
  // longer case-study parts (industry only, no client names; no invented results or quotes)
  brief?: string;
  challenge?: string;
  built?: string[];
};

export const CASE_STORIES: Record<string, CaseStory> = {
  "great-wall-gala-beijing": {
    format: "Gala dinner",
    overview: [
      "A private gala dinner at the foot of a Great Wall gate tower, produced for an international corporate group visiting Beijing.",
      "We turned the historic setting into a full show venue: a clear-roof marquee facing the tower, Chinese festive décor, a stage with LED screens and a programme of traditional performances through the night. Construction, set-up, rehearsals and catering were all completed, and the event itself held, within 24 hours.",
    ],
    scope: [
      "Venue sourcing and permits for a heritage site",
      "Clear-roof marquee, stage and seating for 250 guests",
      "Sound, lighting and LED screens",
      "Chinese festive décor: lanterns, dragons and table design",
      "Dragon dance, cultural shows and MC",
    ],
    services: ["Permits and approvals", "Scenography and stage design", "Sound, lighting and video", "Cultural shows and performances"],
    brief: "The closing gala of a multi-day incentive programme in Beijing for 250 top performers of an Italian telecommunications company, in October 2026. The client wanted one evening that would feel unmistakably Chinese and could only happen in Beijing.",
    challenge: "A heritage site is not an event venue. There was no hall, kitchen or power at the foot of the gate tower, and every element of the build had to respect the site's rules on structures, noise and timing. The show programme itself had to be submitted for approval by the authorities, and October nights by the Wall get cold, so 250 guests needed shelter without losing the view.",
    built: [
      "We completed all works and held the event within 24 hours: marquee construction, set-up, technical rehearsals and catering, followed by the gala itself.",
      "We designed the evening around the gate tower itself. A clear-roof marquee faced the tower so guests could see the lit Wall from every table, with catering, power and back-of-house set up behind the scenes.",
      "The stage carried a wide LED screen framed by an LED surround shaped like the eaves of a Chinese roof, linking the technology to the architecture behind it. Lanterns, dragons and red-and-gold table design carried the theme through the room.",
      "The programme opened with a dragon dance and moved through cultural performances between courses, with an MC guiding the evening. Our team handled the site approvals, the performance approval, coach logistics from the hotel and the full technical production on the night.",
    ],
  },
  "wild-dining-yangshuo": {
    format: "Outdoor gala dinner",
    overview: [
      "A long-table dinner for 40 guests on an open lawn among the karst peaks of Yangshuo, near Guilin.",
      "We built the whole venue from scratch outdoors: chandelier arches over the tables, floral styling, power and lighting for the evening, and local performers in traditional costume. Guests arrived by boat along a picturesque river, and the night ended with dancing around a bonfire surrounded by the iconic karst mountains.",
    ],
    scope: [
      "Outdoor venue sourcing and local approvals",
      "Chandelier arches, long tables and floral design for 40 guests",
      "Power, lighting and sound for an open-air site",
      "National performances and a bonfire dance to close the night",
      "Boat transfers, catering coordination and on-site staff",
    ],
    services: ["Destination and venue consulting", "Venue setup and décor", "Table setup and floral design", "Cultural shows and performances"],
    brief: "A gala dinner for an incentive group of 40 guests visiting Guilin and Yangshuo in 2025, held outdoors among the karst mountains rather than in a hotel. The goal: a dinner guests would remember as the highlight of the trip.",
    challenge: "An open lawn has nothing an event needs: no power, lighting, kitchen, shelter or toilets, and the group had to be brought to the site and back. Weather in the region can turn quickly, so the whole set-up needed a back-up plan.",
    built: [
      "We built a complete venue from scratch: long tables running across the lawn, chandelier arches overhead and floral styling that brought the landscape to the table.",
      "Generators powered lighting designed for the moment the sun went down behind the peaks, along with sound for the programme. Local performers in traditional costume welcomed guests and gave national performances during dinner. After dinner, the evening ended with guests dancing around a bonfire, surrounded by the iconic karst mountains.",
      "We coordinated catering for an outdoor kitchen, on-site staff, boat transfers for the group along a picturesque river and a weather plan agreed in advance with the venue and local partners.",
    ],
  },
  "gala-40-hongkong": {
    format: "Private gala dinner",
    overview: [
      "An intimate high-end dinner for 40 guests on a rooftop terrace facing the Hong Kong skyline.",
      "The evening combined a cocktail reception with traditional performances, fine-dining service and a table setting designed around the view.",
    ],
    scope: [
      "Rooftop venue sourcing and booking",
      "Table design and terrace décor",
      "Live cultural performances",
      "Service staff and hostesses",
      "Lighting for the evening programme",
    ],
    services: ["Venue sourcing and booking", "Table setup and floral design", "Cultural shows and performances", "Hostesses and event staff"],
  },
  "gala-1000-beijing": {
    format: "Gala dinner",
    overview: [
      "A themed gala dinner for 1,000 guests in a Beijing hotel ballroom, held the day after a 1,000-delegate conference in the same venue.",
      "Red lanterns, giant fans and a wide LED stage set the scene for a full evening show, with stage, lighting and screens built to work for every table in the room.",
    ],
    scope: [
      "Concept and theming for 1,000 guests",
      "Stage, LED screens and show lighting",
      "Ballroom décor: lanterns, fans and table design",
      "Show programme and show control",
      "Technical crew on site",
    ],
    services: ["Event concept and theming", "Scenography and stage design", "LED screens and projection", "Show control and direction"],
    brief: "A themed gala dinner for 1,000 guests in a Beijing hotel ballroom, on the second day of a large corporate programme in 2026, in the same hotel venue that had hosted the 1,000-delegate conference the day before. The evening needed to entertain a full ballroom and keep a tight schedule of speeches, dinner service and show.",
    challenge: "At this scale, the risk is that the back of the room sees nothing and feels nothing. Every table needed a clear view of the stage and screens, the show had to fit around service for 1,000 guests, and the décor had to fill a vast ballroom without blocking sightlines. And because the conference had used the same space the day before, the whole venue had to be turned around within 24 hours.",
    built: [
      "Within 24 hours we completely reorganised the space, from the conference set-up of the day before to a full gala ballroom with stage, lighting, décor and table layout.",
      "We designed a wide stage with LED screens sized for the depth of the room, so guests at the far tables saw the same show as those at the front. Lighting and screen content changed through the evening, from welcome to dinner to party.",
      "Red lanterns and giant fans gave the ballroom a strong Chinese theme, placed high and along the walls to keep sightlines open. Table design followed the same palette.",
      "A show caller ran the programme from a written cue list, timing performances, speeches and videos around the kitchen's service, with our technical crew on site from build to load-out.",
    ],
  },
  "conference-250-beijing": {
    format: "Conference",
    overview: [
      "A conference for 250 delegates in Beijing that opened with a laser show.",
      "We produced the stage, lighting and screens for the business sessions and the opening moment, with a technical team running the show from start to finish.",
    ],
    scope: [
      "Stage design and build",
      "Laser and beam lighting show",
      "Sound, LED screens and presentation playback",
      "Show control during sessions",
      "Event branding and signage",
    ],
    services: ["Scenography and stage design", "Special effects", "Sound, lighting and video", "Show control and direction"],
  },
  "skyline-party-beijing": {
    format: "Party",
    overview: [
      "An evening party on a Beijing rooftop with views across the city skyline.",
      "A kinetic light installation became the centrepiece, with music, lighting and a dance floor built for a high-energy night.",
    ],
    scope: [
      "Rooftop venue booking",
      "Kinetic light installation",
      "DJ, sound and party lighting",
      "Bar and lounge set-up",
      "Event staff",
    ],
    services: ["Venue sourcing and booking", "Special effects", "Bands, live music and DJs", "Venue setup and décor"],
  },
  "gala-400-shanghai": {
    brief: "Move a group of 400 from a conference at 1933 Shanghai to a formal dinner at Shanghai Exhibition Center before a skyline party.",
    challenge: "The colonnades shaped both the table plan and the view of the evening programme. The room needed to work for a welcome reception, dinner and entertainment.",
    built: ["We arranged long tables under the chandeliers and used candlelight at table level. Warm architectural lighting carried the same colour up the columns.","The floor plan included a welcome area and a photo zone alongside the dinner seating."],
    format: "Gala dinner",
    overview: [
      "A gala dinner for 400 guests at the iconic Shanghai Exhibition Center, part of a series of events that began with a conference at 1933 Shanghai and ended with a party with a breathtaking view of the Shanghai skyline.",
      "Long candlelit tables, chandeliers and warm architectural lighting gave the colonnaded hall a classic, elegant atmosphere for the evening programme.",
    ],
    scope: [
      "Venue booking and floor plan",
      "Long-table layout and table design",
      "Architectural and ambient lighting",
      "Photo zone and welcome area",
      "Entertainment and evening programme",
    ],
    services: ["Venue sourcing and booking", "Table setup and floral design", "Photo zones and welcome areas", "Sound, lighting and video"],
  },
  "conference-1000-beijing": {
    format: "Conference",
    overview: [
      "A large-scale corporate conference for 1,000 delegates in Beijing.",
      "We delivered a wide stage with LED screens, broadcast-style lighting and a technical team running a full day of plenary sessions. The next day the same venue hosted the gala dinner, so we reorganised the whole space within 24 hours.",
    ],
    scope: [
      "Stage design and build for a 1,000-seat hall",
      "LED screens, sound and lighting",
      "Show control and session management",
      "Event branding and signage",
      "Guest registration and staff",
    ],
    services: ["Scenography and stage design", "LED screens and projection", "Show control and direction", "Guest registration system"],
    brief: "A full-day corporate conference for 1,000 delegates in Beijing in 2026, with plenary sessions on a single main stage. It was day one of a two-day programme: the gala dinner followed on day two in the same venue.",
    challenge: "A room of 1,000 people needs the stage, screens and sound to work equally well from the front row to the back wall, for an entire day. Sessions had to start on time with quick speaker changeovers, and registration had to move 1,000 delegates into the hall smoothly.",
    built: [
      "We designed and built a wide stage with large LED screens and broadcast-style lighting, so speakers looked sharp on screen and in the room.",
      "Our technical team ran sound, playback and show control through every session, with a show caller managing speakers, videos and transitions to the minute.",
      "Event branding, signage, registration and staff guided delegates from arrival to their seats, and kept breaks and returns to the hall on schedule.",
      "After the last session, we reorganised the entire space for the next day's gala dinner within 24 hours.",
    ],
  },
  "event-80th-floor-beijing": {
    format: "Evening event",
    overview: [
      "An evening event for 200 guests on the 80th floor of a Beijing tower, high above the city lights.",
      "The programme mixed a reception, entertainment and music, with lighting designed to keep the panoramic view at the heart of the night.",
    ],
    scope: [
      "High-rise venue booking",
      "Lighting and sound",
      "Entertainment programme",
      "Décor and lounge areas",
      "Photo and video coverage",
    ],
    services: ["Venue sourcing and booking", "Sound, lighting and video", "Artists and talent booking", "Photo, video and aftermovie"],
  },
  "dinner-200-beijing": {
    format: "Themed dinner",
    overview: [
      "A themed dinner for 200 guests in Beijing.",
      "We designed the room around a single theme, from the welcome area to the table settings, stage and entertainment.",
    ],
    scope: [
      "Concept and theming",
      "Venue décor and table design",
      "Stage, sound and lighting",
      "Entertainment and MC",
      "Event staff",
    ],
    services: ["Event concept and theming", "Venue setup and décor", "Table setup and floral design", "MCs and hosts"],
  },
  "conference-400-shanghai": {
    format: "Conference",
    overview: [
      "A conference for 400 delegates at 1933 Shanghai, a landmark Art Deco venue, opening a series of events that continued with a gala dinner at the iconic Shanghai Exhibition Center and a party with a breathtaking view of the Shanghai skyline.",
      "The venue's dome and steel structure were lit as part of the stage design, with screens, sound and staging fitted into a historic building.",
    ],
    scope: [
      "Venue booking at a heritage building",
      "Stage, screens and sound",
      "Architectural lighting of the dome",
      "Seating and delegate flow",
      "Technical crew on site",
    ],
    services: ["Venue sourcing and booking", "Scenography and stage design", "Sound, lighting and video", "On-site technical support"],
    brief: "A conference for 400 delegates in Shanghai in 2025, the first of a series of events: the conference at 1933 Shanghai, a gala dinner at the Shanghai Exhibition Center and a party facing the Shanghai skyline. The venue was chosen for its character, and the sessions still needed the technical quality of a purpose-built hall.",
    challenge: "1933 Shanghai, a former municipal abattoir built in 1933, is an Art Deco landmark of concrete ramps, bridges and a central dome. As a heritage building it limits what can be fixed to its structure, and its concrete spaces needed careful sound and lighting design to work for a full day of presentations.",
    built: [
      "We made the building part of the stage design: architectural lighting picked out the dome and steel structure, so the venue itself became the backdrop.",
      "Screens, sound and staging were fitted into the historic space within the building's rules, and the seating plan and delegate flow worked around the building's ramps and levels.",
      "Our technical crew ran the conference on site, from rehearsals to the last session.",
    ],
  },
  "conference-100-shanghai": {
    format: "Partner conference",
    overview: [
      "A partner conference for 100 delegates in Shanghai.",
      "We produced a fully branded room: stage and screen, floor graphics, seating and printed materials, with technical support throughout the sessions.",
    ],
    scope: [
      "Stage and screen set-up",
      "Room branding, floor graphics and signage",
      "Sound and presentation playback",
      "Seating and delegate materials",
      "On-site technical support",
    ],
    services: ["Event branding and signage", "Sound, lighting and video", "On-site technical support", "Hostesses and event staff"],
  },
  "tech-pavilion": {
    format: "Exhibition stand",
    overview: [
      "A 260 m² pavilion for a medical AI company at a Shanghai exhibition.",
      "We designed an open, technology-led space with demo areas, meeting zones and integrated screens.",
    ],
    scope: ["Stand concept and layout", "3D visualisation", "Screen and lighting design", "Meeting and demo areas"],
    services: ["Exhibition stands", "3D visualisation", "Scenography and stage design", "Event branding and signage"],
    brief: "A 260 m² pavilion design for a medical AI company exhibiting in Shanghai in 2024. The company needed to demonstrate its technology to visitors and hold meetings on the stand.",
    challenge: "Software is hard to show on a busy show floor. The design had to explain the product from the aisle in seconds, give demos room without crowding, and separate quiet meeting areas from the open, public side of the stand.",
    built: [
      "We designed an open, technology-led pavilion with integrated screens that carried the product story from the aisle, and demo stations where visitors could try the software.",
      "Meeting zones sat apart from the demo areas, so conversations could continue away from the traffic.",
      "We developed the concept, layout, lighting and screen design and presented the pavilion in 3D for approval.",
    ],
  },
  "tech-lounge": {
    format: "Exhibition stand",
    overview: [
      "An 80 m² lounge stand for a technology company in Beijing.",
      "We designed a hospitality-focused space for client meetings, combining brand graphics, lighting and comfortable lounge furniture.",
    ],
    scope: ["Stand concept and layout", "3D visualisation", "Lounge and lighting design", "Brand graphics"],
    services: ["Exhibition stands", "3D visualisation", "Event branding and signage"],
  },
  "timber-booth": {
    format: "Exhibition stand",
    overview: [
      "A 50 m² stand for a timber harvesting equipment brand in Shanghai.",
      "We designed a compact stand around the product, with clear brand graphics and space for demonstrations and conversations.",
    ],
    scope: ["Stand concept and layout", "3D visualisation", "Graphics and lighting design", "Product display"],
    services: ["Exhibition stands", "3D visualisation", "Event branding and signage"],
  },
};
