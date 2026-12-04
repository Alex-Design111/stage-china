// Venue pages: /venues (all cities) and /venues/<id>. A shortlist of unique spaces per city,
// grouped by type. Facts come from the venues' own materials, Xiaohongshu and venue listings;
// sizes are shown only where a source gives them. We are independent of these venues.
import type { VenueCity } from "./types";

const P = "/assets/projects/";
const U = "2026-12-03";

export const VENUES_HUB = {
  updated: U,
  metaTitle: "Unique Event Venues in China by City | Stagency China",
  metaDescription: "Unique event spaces in Shanghai, Beijing, Shenzhen and Hong Kong: heritage landmarks, rooftops, art spaces and harbour views, shortlisted by our producers.",
  h1: "Unique event venues in China",
  intro: "Our shortlist of unique event spaces in the four cities where we have teams: heritage landmarks, rooftops, art spaces and waterfronts for gala dinners, launches and corporate events. We book the venue and produce the event there.",
  image: P + "great-wall-gala-beijing-8.jpg",
  imageAlt: "Cocktail tables lit at dusk beside a Great Wall gate tower before a gala dinner",
};

export const VENUE_CITIES: VenueCity[] = [
  {
    id: "shanghai",
    city: "Shanghai",
    cityPage: "shanghai",
    guide: "event-venues-shanghai",
    updated: U,
    metaDescription: "Unique event venues in Shanghai for gala dinners, launches and corporate events: The Stage, 1933 Shanghai, Bund rooftops, TANK and heritage houses.",
    intro: "Shanghai's most interesting event spaces sit along the river: Art Deco landmarks, converted wharves and fuel tanks, and rooftops facing the Bund. Here is our shortlist of venues for gala dinners, launches and corporate events, with what each one is good for.",
    image: P + "conference-400-shanghai-2.jpg",
    imageAlt: "Conference stage under the lit concrete dome of 1933 Shanghai",
    groups: [
      {
        h: "Heritage landmarks",
        intro: "Historic buildings with character of their own, from a 1930s abattoir to a palace-style garden house.",
        venues: [
          { name: "1933 Shanghai", photo: P + "conference-400-shanghai-3.jpg", photoAlt: "Beam of light under the concrete dome of 1933 Shanghai during a conference", area: "Hongkou", kind: "Art Deco former abattoir", about: "A 1930s Art Deco abattoir of concrete ramps, bridges and a central dome. We lit the dome as part of our conference stage design.", caseId: "conference-400-shanghai" },
          { name: "Shanghai Exhibition Center", photo: P + "gala-400-shanghai-3.jpg", photoAlt: "Arched façade of the Shanghai Exhibition Center lit red at night for our gala dinner", zh: "上海展览中心", area: "Jing'an, Yan'an Road", kind: "1950s landmark in Russian neoclassical style", about: "Colonnades, arched halls and a gilded spire in the heart of Jing'an, built in 1955. We lit the façade and halls for our gala dinner here.", caseId: "gala-400-shanghai" },
          { name: "The Grand Halls", photo: "/assets/venues/shanghai-grand-halls.jpg", photoAlt: "The Grand Halls lit at night on the Huangpu River, with the North Bund towers behind", zh: "世界会客厅", area: "North Bund", kind: "Three heritage wharf buildings", about: "A century-old red-brick wharf where Suzhou Creek meets the Huangpu, facing the Bund and Lujiazui, with an open viewing platform on the river." },
          { name: "Yard 200 and INspace", photo: "/assets/venues/shanghai-yard-200.jpg", photoAlt: "Palace-style garden house of Yard 200 lit at dusk behind a lawn", zh: "新华两佰", area: "Xinhua Road, Changning", kind: "Historic garden house and art space", about: "A listed palace-style garden house for launches and private dinners, next to the 5,000 m² INspace art space and the Shanghai Film Art Center." },
          { name: "Amanyangyun", photo: "/assets/venues/shanghai-amanyangyun.jpg", photoAlt: "Restored Ming-era stone house at Amanyangyun with a wooden bridge over a lily pond", zh: "养云安缦", area: "Minhang", kind: "Aman resort of relocated Ming and Qing houses", about: "Centuries-old houses and ancient camphor trees moved here from Jiangxi and rebuilt in a quiet forest, for private dinners and retreats away from the city." },
          { name: "Yan Garden", photo: "/assets/venues/shanghai-yan-garden.jpg", photoAlt: "Red-pillared courtyard with painted ceilings and pine trees at Yan Garden", zh: "衍园", kind: "Classical Chinese garden hotel", about: "A classical Chinese garden setting. It hosted the Tatler Best Asia Pacific 2026 awards in October 2026." },
        ],
      },
      {
        h: "Rooftops and river views",
        intro: "Evenings with the skyline as the backdrop, from 320 metres up to the edge of the water.",
        venues: [
          { name: "The Stage", photo: "/assets/venues/shanghai-the-stage.jpg", photoAlt: "The Stage deck lit at night on top of Sinar Mas Plaza, with the Lujiazui towers and the river behind", area: "North Bund, Hongkou", kind: "Open-air deck on the Sinar Mas Plaza tower", size: "About 320 m above the city", about: "A former helipad turned observation deck, with 360° views over the Bund, Lujiazui and the river. Opened in April 2025." },
          { name: "Flair", photo: "/assets/venues/shanghai-flair.jpg", photoAlt: "Flair terrace at dusk facing the lit Oriental Pearl Tower", area: "Lujiazui", kind: "Rooftop bar, 58th floor, The Ritz-Carlton Shanghai, Pudong", about: "An open terrace facing the Oriental Pearl Tower and the Bund, for receptions and after-parties." },
          { name: "Fairmont Peace Hotel rooftop", photo: "/assets/venues/shanghai-fairmont-peace-hotel-rooftop.jpg", photoAlt: "Fairmont Peace Hotel rooftop terrace looking across the river to the Lujiazui skyline", area: "The Bund", kind: "Art Deco hotel terrace", size: "1,000 m² terrace", about: "The highest rooftop on the Bund, on an Art Deco icon, looking straight across the river to Pudong." },
          { name: "W Shanghai – The Bund ballroom", photo: "/assets/venues/shanghai-w-bund-ballroom.jpg", photoAlt: "W Shanghai – The Bund ballroom set for a banquet with tall floral centrepieces", area: "North Bund", kind: "Hotel ballroom", about: "A ballroom for launches and galas on the North Bund, by the river." },
          { name: "1353 Bund Riverside", photo: "/assets/venues/shanghai-1353-bund-riverside.jpg", photoAlt: "Runway and purple beam lighting inside the 1353 Bund Riverside hall", zh: "滨江1353", area: "Huangpu, by Nanpu Bridge", kind: "Riverside event venue", about: "A riverside venue by Nanpu Bridge with a 20 × 6 m LED main screen and wraparound LED walls built in." },
        ],
      },
      {
        h: "Art and industrial spaces",
        intro: "A former hangar, fuel tanks and an arched glass hall that suit launches, shows and art-led dinners.",
        venues: [
          { name: "TANK Shanghai", photo: "/assets/venues/shanghai-tank.jpg", photoAlt: "Aerial view of the white TANK Shanghai fuel tanks on the West Bund with the city skyline behind", area: "West Bund", kind: "Former aviation fuel tanks", size: "U Tank 1,760 m²; 28 m round hall; 300 m² viewing platform", about: "Round, industrial tanks turned art centre by the river." },
          { name: "Yuz Museum", photo: "/assets/venues/shanghai-yuz-museum.jpg", photoAlt: "Steel-truss hall of the former aircraft hangar at Yuz Museum, with large art installations", area: "West Bund", kind: "Museum in a former aircraft hangar", about: "An old aircraft hangar reworked by Sou Fujimoto, mixing old and new architecture, with views over the Huangpu." },
          { name: "The Hangar", photo: "/assets/venues/shanghai-the-hangar.jpg", photoAlt: "Arched glass roof over the empty main hall of The Hangar", area: "Huaihai Road, Huangpu", kind: "Art community", size: "2,108 m² indoor, about 1,000 m² terrace", about: "A soaring arched glass roof, panoramic windows and a big terrace on Huaihai Road, next to Xintiandi." },
        ],
      },
    ],
    notes: [
      { h: "Book early", p: "Popular venues for April–May and October–November book three to six months ahead." },
      { h: "Heritage rules", p: "Historic buildings often limit what can be fixed to walls and floors and finish earlier, so we plan the build around their rules." },
      { h: "Rain plan", p: "June and early July bring the plum-rain season. Every rooftop or outdoor plan gets an indoor fallback." },
      { h: "What we check", p: "Real capacity for your layout, build and strike times, power, rigging points, noise limits, catering rules and guest arrival." },
    ],
    cases: ["conference-400-shanghai", "gala-400-shanghai", "conference-100-shanghai"],
    faq: [
      { q: "Can you book these venues for us?", a: "Yes. We check dates, negotiate with the venue, handle its rules and approvals, and produce the event there: stage, AV, décor, catering and crew." },
      { q: "Which Shanghai venue suits a gala for 400?", a: "It depends on the evening you want: 1933 Shanghai and the riverside venues for a show, a heritage house for a smaller dinner. Send us your brief and we'll shortlist two or three options." },
      { q: "Can we hold an event on a rooftop?", a: "Yes, on rooftops that take private bookings, such as The Stage, Flair or the Fairmont Peace Hotel. Capacity, noise and weather rules apply, so we always plan an indoor fallback." },
    ],
  },
  {
    id: "beijing",
    city: "Beijing",
    cityPage: "beijing",
    guide: "unique-event-venues-beijing",
    updated: U,
    metaDescription: "Unique event venues in Beijing for gala dinners, launches and corporate events: the Great Wall, a Forbidden City temple, courtyards, rooftops and art spaces.",
    intro: "Beijing can stage evenings no other city can: a gala at the Great Wall, a dinner in a 600-year-old temple by the Forbidden City, cocktails on a terrace facing its golden roofs. Here is our shortlist of venues for gala dinners, launches and corporate events, with what each one is good for.",
    image: P + "great-wall-gala-beijing-1.jpg",
    imageAlt: "Stage with golden dragons set up at a Great Wall gate tower for a gala dinner",
    groups: [
      {
        h: "Imperial and heritage",
        intro: "The Great Wall and centuries-old buildings by the Forbidden City. These need approvals and time, and they are unforgettable.",
        venues: [
          { name: "The Great Wall", photo: "/assets/content/great-wall-at-night.jpg", photoAlt: "The Great Wall lit up at night on the hills outside Beijing", area: "Outside Beijing", kind: "Sections and gate towers open to private events", about: "The signature Beijing evening: dinner beside a lit gate tower with the Wall climbing the hills behind.", caseId: "great-wall-gala-beijing" },
          { name: "Wangjing Lou", photo: "/assets/venues/beijing-wangjing-lou.jpg", photoAlt: "Dinner tables on a lawn with the mountains and the Great Wall behind, at Gubei Water Town", zh: "望京楼", area: "Gubei Water Town, Miyun", kind: "Hilltop terrace facing the Great Wall", about: "One of the highest points of Gubei Water Town, with an open terrace looking straight at the Great Wall, which is lit up at night." },
          { name: "Dongjingyuan", photo: "/assets/venues/beijing-dongjingyuan.jpg", photoAlt: "Red-pillared hall of Dongjingyuan reflected in a long pool", zh: "东景缘", area: "North-east corner of the Forbidden City", kind: "Ming-dynasty temple turned art centre", size: "Main hall 206 m², 4.7 m high", about: "A royal temple complex over 600 years old, once the imperial sutra printing works, now an art centre mixing old halls with modern art and lighting." },
          { name: "Yishu 8", photo: "/assets/venues/beijing-yishu-8.jpg", photoAlt: "Path lined with red lanterns leading to the old Sino-French University building at Yishu 8", zh: "艺术8", area: "Behind the National Art Museum, Dongcheng", kind: "Gallery in a 100-year-old university building", about: "The former Sino-French University building, now a contemporary art gallery with a courtyard and a grand hall." },
        ],
      },
      {
        h: "Courtyards",
        intro: "Restored courtyard houses in the old city for intimate dinners with old-Beijing character.",
        venues: [
          { name: "Jingyan Hanlin Academy", photo: "/assets/venues/beijing-jingyan-hanlin-academy.jpg", photoAlt: "Long dinner table under a red sculpture at Jingyan Hanlin Academy", zh: "京艳·翰林书院", area: "Jianchang Hutong, near the Lama Temple", kind: "Michelin-starred Beijing cuisine in a courtyard", size: "2,000 m² courtyard", about: "A complete traditional courtyard surrounded by the old buildings of the Lama Temple, with its own art space." },
          { name: "Hidden Courtyard", photo: "/assets/venues/beijing-hidden-courtyard.jpg", photoAlt: "Wooden dining room with white columns inside Hidden Courtyard", zh: "隐世院儿", area: "Xiheyan Street, Qianmen", kind: "Three courtyards, old and new", about: "On one of Beijing's most beautiful lanes: a meeting and dining courtyard with original wooden beams, then a mirrored art tunnel." },
          { name: "Zhengyang Mansion", photo: "/assets/venues/beijing-zhengyang-mansion.jpg", photoAlt: "Stone-paved courtyard framed by grey-brick walls and wooden façades at Zhengyang Mansion", zh: "正阳府", kind: "Restored courtyard house", about: "A wide stone-paved courtyard framed by grey brick and warm wooden façades, for dinners, ceremonies and receptions." },
        ],
      },
      {
        h: "Rooftops and skyline",
        intro: "Terraces and high floors with views of the Forbidden City, Wangfujing and the CBD.",
        venues: [
          { name: "Atmosphere bar", photo: P + "event-80th-floor-beijing-1.jpg", photoAlt: "Evening event on the 80th floor above the Beijing CBD", area: "CBD, Chaoyang", kind: "80th floor, China World Summit Wing", about: "Floor-to-ceiling windows 80 floors above the CBD, with the whole city lit up below.", caseId: "event-80th-floor-beijing" },
          { name: "Nino Nina", photo: P + "skyline-party-beijing-2.jpg", photoAlt: "Nino Nina set for our evening party, with the CBD skyline behind the glass", caseId: "skyline-party-beijing", area: "China World Mall North, CBD", kind: "High-floor Italian restaurant with terrace", size: "About 1,000 m² plus a large terrace", about: "270° windows facing the CCTV tower, designed by MOON Architects, with live music in the evening." },
          { name: "MO Bar", photo: "/assets/venues/beijing-mo-bar.jpg", photoAlt: "MO Bar terrace with a long pool and parasols above the rooftops of old Beijing", area: "Mandarin Oriental Wangfujing", kind: "Cocktail bar with open terrace", about: "Brass and deep-blue interiors under lunar-eclipse lights, and a terrace that is one of Beijing's best sunset spots, facing the Forbidden City." },
          { name: "Yun Summer Lounge", photo: "/assets/venues/beijing-yun-summer-lounge.jpg", photoAlt: "Yun Summer Lounge terrace beneath the curved palace-style roof of The Peninsula", area: "The Peninsula Beijing, Wangfujing", kind: "Seasonal rooftop terrace", about: "Just below The Peninsula's palace-style roof, looking over Wangfujing. Open in spring and summer." },
          { name: "Casa Bacardi", photo: "/assets/venues/beijing-casa-bacardi.jpg", photoAlt: "Casa Bacardi terrace with palm trees and a bar at sunset over Sanlitun", area: "Taikoo Li Sanlitun South", kind: "Tropical rooftop bar", about: "Two terraces joined by a restaurant, full of palms and colour, overlooking Sanlitun at sunset and by night." },
          { name: "Lenbach Roof", photo: "/assets/venues/beijing-lenbach-roof.jpg", photoAlt: "Lenbach Roof sky garden with wooden tables, rattan chairs and green walls", area: "Chongwenmen, Dongcheng", kind: "Rooftop restaurant and sky garden", size: "1,500 m², including an 800 m² sky garden", about: "Tiffany-blue terrace, rattan chairs and tropical plants seven floors above the street." },
          { name: "CHAO", photo: "/assets/venues/beijing-chao.jpg", photoAlt: "Tall white atrium with slatted walls at CHAO hotel", area: "Sanlitun", kind: "Design hotel", size: "Ballroom 10 m high, pillar-free", about: "A blank-canvas ballroom for launches and shows, plus a rooftop pool garden for summer parties." },
        ],
      },
      {
        h: "Art and industrial spaces",
        intro: "Galleries, factories and steelworks for launches, shows and creative evenings.",
        venues: [
          { name: "Song Art Gallery", photo: "/assets/venues/beijing-song-art-gallery.jpg", photoAlt: "White gabled gallery building among pine trees at Song Art Gallery", zh: "松美术馆", area: "North-east outskirts, Shunyi", kind: "Private art museum in a pine garden", size: "Main building 2,200 m²", about: "A white gabled building on a long lawn with 199 pine trees, on land that was once a horse farm." },
          { name: "Moka Art Center, Riyao Hall", photo: "/assets/venues/beijing-moka-art-center.jpg", photoAlt: "White arched hall with skylights at Moka Art Center", zh: "摩卡艺术中心·日曜空间", area: "East 3rd Ring, Chaoyang", kind: "Art venue", size: "600 m² pillar-free, up to 15 m high", about: "A white arched hall with a spiral staircase and its own lawn, used for brand events and exhibitions." },
          { name: "798 Art District", photo: "/assets/venues/beijing-798-art-district.jpg", photoAlt: "Saw-tooth brick factory hall and chimney in the 798 Art District", area: "Chaoyang", kind: "Galleries in former factory buildings", about: "Saw-tooth factory halls for launches, exhibitions and creative evenings." },
          { name: "Shougang Park", photo: "/assets/venues/beijing-shougang-park.jpg", photoAlt: "Converted Shougang steelworks hall at dusk with cooling towers and the Western Hills", area: "Shijingshan", kind: "Former steelworks", about: "Blast furnaces, cooling towers and the Winter Olympics Big Air jump: a dramatic industrial setting in the west of the city." },
        ],
      },
    ],
    notes: [
      { h: "Approvals take time", p: "Heritage sites such as the Great Wall and Dongjingyuan need approvals from the site and the authorities. Allow four to six months." },
      { h: "Security", p: "Security tightens around major state events, which can affect deliveries, drones and approvals." },
      { h: "Weather", p: "Winters are cold and dry, springs windy. For outdoor events, May–June and September–October work best." },
      { h: "Avoid Golden Week", p: "The National Day holiday in early October fills heritage sites and raises prices." },
    ],
    cases: ["great-wall-gala-beijing", "event-80th-floor-beijing", "skyline-party-beijing"],
    faq: [
      { q: "Can we hold a dinner at the Great Wall or the Forbidden City?", a: "At the Great Wall, yes, on sections that accept private events, with approvals; Wangjing Lou in Gubei also looks straight at it. The Forbidden City itself is almost never available, but Dongjingyuan, a 600-year-old temple complex at its north-east corner, is." },
      { q: "Can you book these venues for us?", a: "Yes. We check dates, handle approvals and the venue's rules, and produce the event: stage, AV, décor, catering, shows and crew." },
      { q: "How far ahead should we book?", a: "Four to six months for heritage sites, three months or more for popular rooftops and art venues in spring and autumn." },
    ],
  },
  {
    id: "shenzhen",
    city: "Shenzhen",
    cityPage: "shenzhen-hong-kong",
    updated: U,
    metaDescription: "Unique event venues in Shenzhen for launches, gala dinners and corporate events: art museums, Shekou factories, a skyscraper helipad and bay terraces.",
    intro: "Shenzhen's best event spaces are new: art museums, converted factories in Shekou and OCT, and terraces over Shenzhen Bay. Here is our shortlist of venues for launches, gala dinners and corporate events, from our Shenzhen and Hong Kong team.",
    image: "/assets/content/stage-lanterns-beam-lights.jpg",
    imageAlt: "Stage with red lanterns and beam lights set for a gala dinner",
    groups: [
      {
        h: "Art, design and industrial spaces",
        intro: "New museums, design centres and converted factories for launches and art-led evenings.",
        venues: [
          { name: "Shenzhen International Art Museum", area: "Guangming", kind: "New art museum", about: "Range Rover held its Greater Bay Area launch here in November 2026: an art show by day and the launch at night." },
          { name: "MOCAPE", area: "Futian", kind: "Museum of Contemporary Art and Planning Exhibition", about: "Striking cloud-like architecture in the civic centre." },
          { name: "Design Society", area: "Shekou", kind: "Sea World Culture and Arts Center", about: "A waterfront building by Fumihiko Maki with galleries and terraces." },
          { name: "Artron Art Center", zh: "雅昌深圳艺术中心", area: "Futian", kind: "Art centre and museum hall", about: "A museum hall for banquets and launches." },
          { name: "Value Factory", zh: "价值工厂", area: "Shekou", kind: "Former glass factory", about: "Industrial halls and silos by the sea, with a clock museum inside." },
          { name: "OCT Loft", area: "Nanshan", kind: "Creative park in former factories", about: "Converted factory halls, such as North C2, for fashion and design launches." },
          { name: "Xili Art Space", zh: "西里艺术空间", area: "OCT, Nanshan", kind: "White-box art space", size: "1,500 m², 6 m high", about: "For car launches, luxury salons, shows and private banquets." },
        ],
      },
      {
        h: "Outdoor and waterfront",
        intro: "A helipad, the bay and a golf-club lawn: settings that make a launch or a dinner memorable.",
        venues: [
          { name: "Helipad, Great China International Exchange Square", area: "Futian", kind: "Skyscraper rooftop helipad", about: "Hosted the TOPSKYLINE fashion show in June 2025, high above the city." },
          { name: "Sip Up Villa", area: "Prince Bay, Shekou", kind: "Restaurant with a sea-view rooftop", about: "A dining room looking over Prince Bay and its own sea-view terrace for sunset drinks." },
          { name: "Shenzhen Bay Yacht Club", area: "Nanshan", kind: "Marina", about: "Has hosted a fashion show at the water's edge." },
          { name: "ÉPICE lawn, Shahe Golf Club", area: "Nanshan", kind: "Golf-club lawn and restaurant", about: "A green golf-course lawn in the city, chosen by Chanel and Celine for VIP dinners." },
        ],
      },
      {
        h: "Hotels with standout spaces",
        intro: "Hotel venues that go beyond the ballroom: terraces, a glass conservatory and a residence.",
        venues: [
          { name: "The St. Regis Shenzhen Qianhai", area: "Qianhai", kind: "Top-floor terrace", about: "Designed by André Fu, with a terrace over Shenzhen Bay, a fireplace and a live band." },
          { name: "Four Seasons Hotel Shenzhen", area: "Futian", kind: "Multi-level outdoor terraces", about: "Tiered garden terraces for outdoor galas in the heart of Futian, plus a 29th-floor ballroom." },
          { name: "Andaz Shenzhen Bay Conservatory", area: "Nanshan", kind: "Glass-roofed event hall", size: "504 m²", about: "A pitched glass roof that fills the room with daylight." },
          { name: "Grand Hyatt Shenzhen", area: "Luohu", kind: "Salon du Theatre and The Mansion", size: "The Mansion 550 m²", about: "A salon with an open kitchen and terrace, and a residence-style venue with six private rooms." },
        ],
      },
    ],
    notes: [
      { h: "Best months", p: "October to December is the most comfortable. Summer is hot and humid, with typhoons from about May to October." },
      { h: "Tower venues", p: "Venues in office towers limit lift sizes, floor loads and noise hours, so stage builds are planned around them." },
      { h: "Cantonese on our team", p: "Our Shenzhen and Hong Kong team includes local Cantonese speakers, which makes work with venues and suppliers faster." },
      { h: "Two cities, one programme", p: "Shenzhen follows mainland rules and Hong Kong has its own. For programmes in both cities we handle each side and the border logistics." },
    ],
    cases: ["gala-40-hongkong"],
    faq: [
      { q: "Can you book these venues for us?", a: "Yes. Our Shenzhen and Hong Kong team checks dates, handles the venue's rules and produces the event: stage, AV, décor, catering and crew." },
      { q: "Can we combine Shenzhen and Hong Kong in one programme?", a: "Yes. We run events in both cities and handle moving people, equipment and suppliers across the border." },
      { q: "When is the best time for an outdoor event in Shenzhen?", a: "October to December, outside the typhoon season and the summer heat." },
    ],
  },
  {
    id: "hong-kong",
    city: "Hong Kong",
    cityPage: "shenzhen-hong-kong",
    updated: U,
    metaDescription: "Unique event venues in Hong Kong for gala dinners, launches and corporate events: museums, heritage buildings, rooftop bars and Victoria Harbour.",
    intro: "Hong Kong's best event spaces look out over Victoria Harbour: museums in West Kowloon, heritage compounds in Central and rooftop bars high above the city. Here is our shortlist of venues for gala dinners, launches and corporate events, from our Shenzhen and Hong Kong team.",
    image: P + "gala-40-hongkong-1.jpg",
    imageAlt: "Rooftop terrace set for a dinner, facing the Hong Kong skyline at night",
    groups: [
      {
        h: "Museums and heritage",
        intro: "World-class museums and restored colonial buildings, many with harbour views.",
        venues: [
          { name: "M+", area: "West Kowloon", kind: "Museum of visual culture", about: "A landmark museum on the harbour front; The Forum has floor-to-ceiling windows onto Victoria Harbour." },
          { name: "Hong Kong Palace Museum", area: "West Kowloon", kind: "Museum", about: "Treasures from Beijing's Palace Museum in a building by Rocco Yim at the tip of West Kowloon." },
          { name: "Tai Kwun", area: "Central", kind: "Former police station and prison", about: "Three declared monuments, 170 years old, with open courtyards and studios in the heart of Central." },
          { name: "Hong Kong Maritime Museum", area: "Central Pier 8", kind: "Museum on the harbour", about: "On Central Pier 8, with the skyline as a backdrop, right on the water." },
          { name: "PMQ", area: "Central", kind: "Creative hub in former police quarters", about: "A courtyard and studios for launches and markets." },
          { name: "The Pawn", zh: "和昌大押", area: "Wan Chai", kind: "Four linked tong lau buildings", about: "Grade II historic buildings with verandas, French windows and a rooftop; parts date from before 1888." },
          { name: "Haw Par Mansion", zh: "虎豹别墅", area: "Tai Hang", kind: "1930s Chinese-Western mansion", about: "One of Hong Kong's most striking heritage houses, built in 1935–36." },
        ],
      },
      {
        h: "Rooftops and skyline bars",
        intro: "The city's views, from The Peak to the 118th floor.",
        venues: [
          { name: "Sky Terrace 428", area: "The Peak", kind: "Viewing terrace, The Peak Tower", about: "Hong Kong's highest viewing platform, 428 m above sea level, over the harbour and the city." },
          { name: "Peridot", area: "Central", kind: "Cocktail bar, 38th floor, The Henderson", about: "An all-green interior in a Zaha Hadid tower, high above Central." },
          { name: "Terrace Boulud", area: "Central", kind: "Rooftop terrace, Prince's Building", about: "Daniel Boulud's terrace on the former Sevva site, facing the harbour." },
          { name: "Cardinal Point", area: "Central", kind: "Art Deco bar with a 45th-floor terrace", about: "270° views over the harbour and the skyline." },
          { name: "Vista", area: "Tsim Sha Tsui", kind: "Rooftop restaurant, One Peking", about: "Panoramic views over Victoria Harbour from the top of One Peking." },
          { name: "Pier 7", area: "Central", kind: "Café and bar on the Star Ferry pier", about: "A pier-top terrace facing Kowloon across the water." },
          { name: "Ozone", area: "West Kowloon", kind: "Bar, 118th floor, The Ritz-Carlton", about: "One of the highest bars in the world, with sweeping views from the 118th floor." },
        ],
      },
      {
        h: "Restaurants, clubs and the harbour",
        intro: "Dinners with a story, and evenings on the water itself.",
        venues: [
          { name: "Hutong", area: "Tsim Sha Tsui", kind: "Northern Chinese restaurant, 18th floor, H Zentre", about: "Old-Beijing interiors and red lanterns, with Victoria Harbour views." },
          { name: "Mott 32", area: "Central", kind: "Restaurant in a former bank basement", about: "An award-winning interior by Joyce Wang that tells Hong Kong's story." },
          { name: "The China Club", area: "Central", kind: "Private members' club, Old Bank of China Building", about: "A private members' club full of Chinese art, in a landmark bank building." },
          { name: "The Legacy House, Rosewood Hong Kong", area: "Tsim Sha Tsui", kind: "Cantonese restaurant", about: "Michelin-starred Cantonese dining with panoramic harbour views." },
          { name: "The Regent Hong Kong", area: "Tsim Sha Tsui", kind: "Harbour-front hotel", about: "A Hong Kong icon on the Tsim Sha Tsui waterfront, reopened after renovation, facing Hong Kong Island." },
          { name: "Victoria Harbour", area: "On the water", kind: "Junks, yachts and floating stages", about: "A launch or a dinner on the harbour itself. Clarins held a floating launch in April 2026." },
        ],
      },
    ],
    notes: [
      { h: "Book early", p: "The best rooftops and museums fill up for October–December. Book three months or more ahead." },
      { h: "Weather warnings", p: "Typhoon and rainstorm signals can stop an event, so every outdoor plan has an indoor fallback." },
      { h: "Museums and heritage", p: "Museums and heritage sites set their own rules on set-up, catering and timing, so we plan around them early." },
      { h: "Cantonese on our team", p: "Our Shenzhen and Hong Kong team includes local Cantonese speakers, which makes work with venues and suppliers faster." },
    ],
    cases: ["gala-40-hongkong"],
    faq: [
      { q: "Can you book these venues for us?", a: "Yes. Our Shenzhen and Hong Kong team checks dates, negotiates with the venue and produces the event: stage, AV, décor, catering and crew." },
      { q: "Can we hold an event on Victoria Harbour?", a: "Yes, on a junk, a yacht or a floating stage, depending on guest numbers. We arrange the boat, the catering and the production." },
      { q: "Can we combine Hong Kong and Shenzhen in one programme?", a: "Yes. We run events in both cities and handle moving people, equipment and suppliers across the border." },
    ],
  },
];

export const venueCityById = (id: string) => VENUE_CITIES.find((v) => v.id === id);
export const venueCount = (v: VenueCity) => v.groups.reduce((n, g) => n + g.venues.length, 0);
export const venuesForCityPage = (cityPage: string) => VENUE_CITIES.filter((v) => v.cityPage === cityPage);
