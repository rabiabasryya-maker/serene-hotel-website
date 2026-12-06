import type { RoomDisplayName, RoomId } from '../lib/firebase';

export const HOTEL_IMAGES = {
  hero: '/src/assets/images/hero_serene_islamabad_1796406496201.jpg',
  deluxeRoom: '/src/assets/images/room_deluxe_islamabad_1796406495418.jpg',
  executiveRoom: '/src/assets/images/room_executive_islamabad_1796406495353.jpg',
  premierSuite: '/src/assets/images/room_premier_suite_1796406495617.jpg',
  rooftopPool: '/src/assets/images/amenity_rooftop_pool_1796406495299.jpg',
  diningLobby: '/src/assets/images/dining_lobby_islamabad_1796406495761.jpg',
} as const;

export interface RoomCategory {
  id: RoomId;
  name: RoomDisplayName;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  bedConfig: string;
  maxGuests: number;
  sizeSqm: number;
  viewLabel: string;
  /** Editable sample nightly rate in PKR */
  pricePerNightPkr: number;
  image: string;
  highlights: string[];
}

export const ROOMS: RoomCategory[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    tagline: 'Refined comfort framed by the Margalla foothills',
    shortDescription:
      'Tailored ivory linens, warm walnut accents, and private balcony views of the lush Margalla Hills.',
    fullDescription:
      'Designed as a tranquil urban sanctuary, our Deluxe Room pairs bespoke Pakistani walnut millwork with crisp Egyptian cotton bedding, alabaster bedside lamps, and floor-to-ceiling terrace doors opening toward the Margalla ridge.',
    bedConfig: '1 King Bed',
    maxGuests: 2,
    sizeSqm: 42,
    viewLabel: 'Margalla Hills View',
    pricePerNightPkr: 18000,
    image: HOTEL_IMAGES.deluxeRoom,
    highlights: [
      'Private balcony overlooking Margalla greenery',
      'Rain shower & marble vanity with botanical bath amenities',
      'Complimentary high-speed fiber Wi-Fi & espresso bar',
      '24-hour in-room dining & evening turndown service',
    ],
  },
  {
    id: 'executive-room',
    name: 'Executive Room',
    tagline: 'Generous lounge seating for diplomatic and business stays',
    shortDescription:
      'Expansive corner sanctuary with a sunlit reading lounge, work desk, and panoramic Islamabad vistas.',
    fullDescription:
      'Crafted for discerning travelers seeking both serenity and productivity, the Executive Room offers dual-aspect windows, a velvet lounge corner, dedicated executive desk, and complimentary access to our Rooftop Lounge evening tea.',
    bedConfig: '1 King or Twin Beds',
    maxGuests: 3,
    sizeSqm: 56,
    viewLabel: 'Panoramic City & Hills',
    pricePerNightPkr: 24000,
    image: HOTEL_IMAGES.executiveRoom,
    highlights: [
      'Separate armchair reading nook & travertine table',
      'Priority early check-in & late checkout upon availability',
      'Complimentary pressing of two garments per stay',
      'Dedicated high-speed workspace & universal power hub',
    ],
  },
  {
    id: 'premier-suite',
    name: 'Premier Suite',
    tagline: 'Separate parlor and sunset terrace above the capital',
    shortDescription:
      'Grand suite with forest-green velvet parlor, master bedroom, and dramatic sunset views over Islamabad.',
    fullDescription:
      'Our signature residential suite unites a spacious formal living room, travertine entertaining table, and private master sanctuary with panoramic west-facing views toward Faisal Mosque and the Margalla peaks.',
    bedConfig: '1 Grand King Bed + Parlor',
    maxGuests: 4,
    sizeSqm: 88,
    viewLabel: 'Faisal Mosque & Sunset Ridge',
    pricePerNightPkr: 35000,
    image: HOTEL_IMAGES.premierSuite,
    highlights: [
      'Separate velvet parlor & private guest powder room',
      'Soaking bathtub, double vanity & bespoke wellness kit',
      'Complimentary private airport transfer (Islamabad International)',
      'Dedicated butler pantry & sunset terrace dining setup',
    ],
  },
];

export interface AmenityItem {
  id: string;
  title: string;
  shortTitle: string;
  hours: string;
  location: string;
  description: string;
  highlights: string[];
}

export const AMENITIES: AmenityItem[] = [
  {
    id: 'pool',
    title: 'Rooftop Swimming Pool',
    shortTitle: 'Rooftop Swimming Pool',
    hours: '06:30 – 22:00 Daily',
    location: 'Level 7 Sky Terrace',
    description:
      'Temperature-controlled infinity pool looking directly onto the forested Margalla Hills, framed by teak loungers and warm evening lanterns.',
    highlights: ['Heated year-round', 'Poolside herbal infusions', 'Private cabanas'],
  },
  {
    id: 'dining',
    title: 'Gourmet Dining',
    shortTitle: 'Gourmet Dining',
    hours: '07:00 – 23:30 Daily',
    location: 'Zafraan Brasserie & Terrace',
    description:
      'Seasonal Pakistani heritage cuisine and international fine dining prepared with northern mountain produce, saffron, and wood-fired tandoor craft.',
    highlights: ['Organic Potohar sourcing', 'Private dining alcove', 'Artisanal breakfast'],
  },
  {
    id: 'spa',
    title: 'Spa & Wellness',
    shortTitle: 'Spa & Wellness',
    hours: '09:00 – 22:00 Daily',
    location: 'Level 2 Sanctuary Wing',
    description:
      'Restorative Himalayan salt stone therapies, cedarwood steam rooms, and quiet botanical treatment suites designed for unhurried renewal.',
    highlights: ['Himalayan salt therapy', 'Couples sanctuary suite', 'Aromatherapy steam'],
  },
  {
    id: 'lounge',
    title: 'Lounge Bar',
    shortTitle: 'Lounge Bar',
    hours: '12:00 – 00:00 Daily',
    location: 'Grand Lobby Conservatory',
    description:
      'Evening tea salon and zero-proof botanical conservatory serving single-origin Kahwa, saffron mocktails, and artisanal patisserie.',
    highlights: ['Kashmiri Kahwa service', 'Zero-proof botanicals', 'Live acoustic evenings'],
  },
  {
    id: 'wifi',
    title: 'High-Speed Wi-Fi',
    shortTitle: 'High-Speed Wi-Fi',
    hours: '24 Hours Complimentary',
    location: 'Property-Wide Fiber Network',
    description:
      'Dedicated symmetrical enterprise fiber across all guest suites, meeting salons, and garden terraces for seamless diplomatic and executive calls.',
    highlights: ['Dedicated VLAN privacy', 'Zero-drop roaming', '24/7 IT concierge'],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Architecture' | 'Rooms & Suites' | 'Dining & Pool' | 'Islamabad Views';
  caption: string;
  image: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'exterior-dusk',
    title: 'Serene Hotel Exterior & Approach',
    category: 'Architecture',
    caption: 'Stone-and-timber architecture illuminated at dusk beneath the Margalla ridge.',
    image: HOTEL_IMAGES.hero,
    objectPosition: 'object-right',
  },
  {
    id: 'faisal-mosque-vista',
    title: 'Margalla Hills & Faisal Mosque Vista',
    category: 'Islamabad Views',
    caption: 'Unobstructed twilight views toward Islamabad’s iconic Faisal Mosque.',
    image: HOTEL_IMAGES.hero,
    objectPosition: 'object-[28%_45%]',
  },
  {
    id: 'deluxe-sanctuary',
    title: 'Deluxe Room Sanctuary',
    category: 'Rooms & Suites',
    caption: 'Floor-to-ceiling mountain light with tailored walnut millwork and ivory linens.',
    image: HOTEL_IMAGES.deluxeRoom,
  },
  {
    id: 'executive-corner',
    title: 'Executive Lounge Corner',
    category: 'Rooms & Suites',
    caption: 'Dual-aspect Islamabad corner suite designed for serene work and rest.',
    image: HOTEL_IMAGES.executiveRoom,
  },
  {
    id: 'premier-parlor',
    title: 'Premier Suite Living Parlor',
    category: 'Rooms & Suites',
    caption: 'Forest-green velvet seating and travertine accents facing the golden-hour sky.',
    image: HOTEL_IMAGES.premierSuite,
  },
  {
    id: 'rooftop-infinity',
    title: 'Rooftop Infinity Pool',
    category: 'Dining & Pool',
    caption: 'Lantern-lit infinity deck overlooking the evergreen foothills of Islamabad.',
    image: HOTEL_IMAGES.rooftopPool,
  },
  {
    id: 'zafraan-dining',
    title: 'Grand Dining Hall & Lounge',
    category: 'Dining & Pool',
    caption: 'Brass chandeliers, emerald velvet banquettes, and candlelit seasonal dining.',
    image: HOTEL_IMAGES.diningLobby,
  },
];

export interface SampleTestimonial {
  id: string;
  authorName: string;
  authorOrigin: string;
  stayRoom: RoomDisplayName;
  rating: number;
  quote: string;
  isSample: true;
}

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    authorName: 'Ayesha Mansoor',
    authorOrigin: 'Lahore · Diplomatic Summit Guest',
    stayRoom: 'Premier Suite',
    rating: 5,
    quote:
      'Waking up to the mist drifting across the Margalla Hills while Faisal Mosque caught the morning light felt unforgettable. The suite service was discreet, warm, and genuinely attentive.',
    isSample: true,
  },
  {
    id: 'sample-2',
    authorName: 'Dr. Tariq Mehmood',
    authorOrigin: 'London · Visiting Consultant',
    stayRoom: 'Executive Room',
    rating: 5,
    quote:
      'From the quiet espresso corner in the Executive Room to the lantern-lit rooftop swim after meetings, Serene Hotel balances international five-star calm with true Pakistani warmth.',
    isSample: true,
  },
  {
    id: 'sample-3',
    authorName: 'Sana & Bilal Qureshi',
    authorOrigin: 'Karachi · Anniversary Weekend',
    stayRoom: 'Deluxe Room',
    rating: 5,
    quote:
      'The candlelit dinner at Zafraan Brasserie and the Himalayan salt spa session made our weekend escape effortless. Every detail—from linen quality to Kashmiri Kahwa—felt curated.',
    isSample: true,
  },
];

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}
