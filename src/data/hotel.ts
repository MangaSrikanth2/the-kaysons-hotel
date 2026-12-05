export interface RoomCategory {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  size: string;
  bedConfig: string;
  occupancy: string;
  maxAdults: number;
  image: string;
  description: string;
  amenities: string[];
  highlights: string[];
  rateNote: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName:
    | "Utensils"
    | "Wifi"
    | "Car"
    | "Clock"
    | "Plane"
    | "ConciergeBell"
    | "ShieldCheck"
    | "Building2";
  image?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Exterior" | "Rooms" | "Interiors" | "Dining" | "Surroundings";
  caption: string;
  src: string;
  span?: "tall" | "wide" | "standard";
}

export const HOTEL_INFO = {
  name: "The Kaysons Hotel",
  alternateName: "Kaysons Premium Boutique Hotel",
  shortName: "KAYSONS",
  tagline: "Calm Boutique Hospitality Minutes from Hyderabad International Airport",
  starCategory: "3-Star Boutique Hotel",
  locationShort: "Shamshabad, Hyderabad",
  address: {
    line1: "Plot No. 2, Survey No. 2, D.No. 23-183/2/20/B/A/1",
    line2: "Madhura Nagar, Shamshabad",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "501218",
    country: "India",
    full: "Plot No. 2, Survey No. 2, D.No. 23-183/2/20/B/A/1, Madhura Nagar, Shamshabad, Hyderabad, Telangana 501218, India",
  },
  contact: {
    directoryPhone: "+91 80692 66019",
    directoryPhoneHref: "tel:+918069266019",
    phoneNote: "Verified Booking Directory Helpline (Direct front-desk & WhatsApp number pending GBP verification)",
    emailPlaceholder: "reservations@kaysonshotel.example",
    emailVerified: false,
    whatsappVerified: false,
    gbpUrl: "https://share.google/yyH5UIMCqKp87GqP3",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=The+Kaysons+Hotel+Madhura+Nagar+Shamshabad+Hyderabad+501218",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=The+Kaysons+Hotel+Madhura+Nagar+Shamshabad+Hyderabad+501218&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  hours: {
    frontDesk: "24 Hours",
    checkIn: "12:00 PM – 2:00 PM",
    checkOut: "10:00 AM – 12:00 PM",
    checkInNote: "Early check-in & late check-out subject to availability upon request.",
  },
  proximity: [
    { label: "Rajiv Gandhi International Airport (HYD)", distance: "Approx. 3–5 km (10–15 min)" },
    { label: "Shamshabad Bus Stop", distance: "Approx. 1.2 km" },
    { label: "Umdanagar Railway Station", distance: "Approx. 2.5 km" },
    { label: "GMR Aero City", distance: "Short drive" },
  ],
  policies: [
    "Valid government-issued photo ID is required at check-in for all guests.",
    "Outside food is restricted inside guest rooms; in-house dining is available.",
    "Reservation requests submitted online are reviewed promptly by the reservations team before confirmation.",
  ],
};

export const HERO_SLIDES = [
  {
    id: "facade",
    image: "/images/hero-hotel.jpg",
    eyebrow: "Madhura Nagar • Shamshabad, Hyderabad",
    headline: "Refined Calm Minutes from Hyderabad Airport",
    subheadline:
      "The Kaysons Hotel pairs serene boutique interiors with attentive 24-hour hospitality just 10–15 minutes from Rajiv Gandhi International Airport.",
  },
  {
    id: "lobby",
    image: "/images/about-lobby.jpg",
    eyebrow: "Kaysons Premium Boutique Hotel",
    headline: "Thoughtful Comfort for Transit & Business Stays",
    subheadline:
      "Clean, well-appointed air-conditioned rooms, on-site dining, complimentary parking, and seamless airport transfer assistance.",
  },
  {
    id: "corridor",
    image: "/images/parallax-corridor.jpg",
    eyebrow: "Quiet Architectural Warmth",
    headline: "Designed for Restful Arrivals & Effortless Departures",
    subheadline:
      "Whether pausing between international flights or visiting South Hyderabad, experience unhurried service around the clock.",
  },
];

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: "standard",
    slug: "standard-room",
    name: "Standard Room",
    tagline: "Crisp Essentials & Restful Transit Comfort",
    size: "Approx. 240 sq. ft.",
    bedConfig: "King or Twin Beds",
    occupancy: "Up to 2 Adults",
    maxAdults: 2,
    image: "/images/room-standard.jpg",
    description:
      "Thoughtfully arranged for solo travelers, couples, and airport transit guests seeking clean modern interiors, calm city views, and reliable everyday comforts.",
    amenities: [
      "Air Conditioning",
      "Free High-Speed Wi-Fi",
      "Flat-Screen Smart TV",
      "Tea & Coffee Kettle",
      "Work Desk",
      "Attached Bathroom (Hot/Cold Water & Toiletries)",
    ],
    highlights: ["City View", "Daily Housekeeping", "24-Hour Room Service"],
    rateNote: "Rate shared upon reservation request based on dates",
  },
  {
    id: "executive",
    slug: "executive-room",
    name: "Executive Room",
    tagline: "Spacious King Configuration for Business & Extended Stays",
    size: "Spacious Upgraded Layout",
    bedConfig: "1 King Bed",
    occupancy: "Up to 2 Adults",
    maxAdults: 2,
    image: "/images/room-executive.jpg",
    description:
      "An elevated double and corner layout featuring generous floor space, a dedicated seating zone, electronic safe, and quiet acoustic comfort for business travelers.",
    amenities: [
      "1 King Bed",
      "Air Conditioning",
      "Free High-Speed Wi-Fi",
      "Flat-Screen Smart TV",
      "Seating Area & Wardrobe",
      "Electronic Safe & Tea/Coffee Kettle",
    ],
    highlights: ["Corner / Upgraded Space", "Dedicated Workspace", "Express Check-in Support"],
    rateNote: "Rate shared upon reservation request based on dates",
  },
  {
    id: "deluxe",
    slug: "deluxe-room",
    name: "Deluxe Room",
    tagline: "Our Premier Boutique Category with Lounge Comfort",
    size: "Approx. 255–280 sq. ft.",
    bedConfig: "King or Twin Configuration",
    occupancy: "Up to 2 Adults",
    maxAdults: 2,
    image: "/images/room-deluxe.jpg",
    description:
      "Designed with upscale furnishings, refined bedding, and a relaxed sitting area—with select rooms featuring a mini-fridge and private balcony.",
    amenities: [
      "Air Conditioning",
      "Free High-Speed Wi-Fi",
      "Flat-Screen Smart TV",
      "Lounge Seating Area",
      "Mini-Fridge & Balcony (Select Rooms)",
      "Attached Bathroom with Toiletries",
    ],
    highlights: ["Select Balcony Rooms", "Upscale Finishes", "Breakfast Plan Available"],
    rateNote: "Rate shared upon reservation request based on dates",
  },
];

export const VERIFIED_AMENITIES: AmenityItem[] = [
  {
    id: "dining",
    title: "On-Site Dining & Breakfast",
    category: "Culinary",
    description:
      "In-house restaurant and dining service offering freshly prepared meals and daily breakfast options convenient for early departures and relaxed evenings.",
    iconName: "Utensils",
    image: "/images/dining-restaurant.jpg",
  },
  {
    id: "airport-transfer",
    title: "Airport Transfer Assistance",
    category: "Transit",
    description:
      "Located approximately 3–5 km (10–15 minutes) from Rajiv Gandhi International Airport, with paid pickup and drop-off arranged on request.",
    iconName: "Plane",
  },
  {
    id: "front-desk",
    title: "24-Hour Front Desk & Concierge",
    category: "Hospitality",
    description:
      "Round-the-clock reception team supporting late-night landings, express check-in/out requests, luggage assistance, and local travel guidance.",
    iconName: "Clock",
  },
  {
    id: "wifi",
    title: "Complimentary High-Speed Wi-Fi",
    category: "Connectivity",
    description:
      "Reliable complimentary Wi-Fi coverage throughout all guest rooms and lobby spaces for remote work, boarding passes, and streaming.",
    iconName: "Wifi",
  },
  {
    id: "parking",
    title: "Free On-Site & Valet Parking",
    category: "Arrival",
    description:
      "Dedicated complimentary self-parking and valet parking support on the premises for private vehicles and chauffeured arrivals.",
    iconName: "Car",
    image: "/images/exterior-arrival.jpg",
  },
  {
    id: "room-service",
    title: "Room Service & Daily Housekeeping",
    category: "Comfort",
    description:
      "Attentive room service, crisp daily housekeeping, elevator access to upper floors, 24-hour power backup, and CCTV surveillance.",
    iconName: "ShieldCheck",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-hero",
    title: "Evening Architectural Facade",
    category: "Exterior",
    caption: "Warm dusk lighting welcoming arriving travelers in Madhura Nagar, Shamshabad",
    src: "/images/hero-hotel.jpg",
    span: "wide",
  },
  {
    id: "g-lobby",
    title: "Boutique Reception Lounge",
    category: "Interiors",
    caption: "Calm travertine textures and deep forest accents in the arrival lounge",
    src: "/images/about-lobby.jpg",
    span: "tall",
  },
  {
    id: "g-deluxe",
    title: "Deluxe Room Suite",
    category: "Rooms",
    caption: "Approx. 255–280 sq. ft. featuring plush bedding and lounge seating",
    src: "/images/room-deluxe.jpg",
    span: "standard",
  },
  {
    id: "g-dining",
    title: "In-House Restaurant & Dining",
    category: "Dining",
    caption: "Intimate dining setting for daily breakfast and freshly prepared meals",
    src: "/images/dining-restaurant.jpg",
    span: "standard",
  },
  {
    id: "g-executive",
    title: "Executive King Room",
    category: "Rooms",
    caption: "Upgraded corner configuration with dedicated workspace and warm lighting",
    src: "/images/room-executive.jpg",
    span: "standard",
  },
  {
    id: "g-standard",
    title: "Standard Boutique Room",
    category: "Rooms",
    caption: "Approx. 240 sq. ft. designed for crisp comfort and effortless transit stays",
    src: "/images/room-standard.jpg",
    span: "standard",
  },
  {
    id: "g-corridor",
    title: "Gallery Corridor & Quiet Corners",
    category: "Interiors",
    caption: "Fluted timber warmth and serene lighting connecting guest floors",
    src: "/images/parallax-corridor.jpg",
    span: "wide",
  },
  {
    id: "g-arrival",
    title: "Arrival Portico & Parking",
    category: "Surroundings",
    caption: "Complimentary on-site parking just 10–15 minutes from HYD Airport",
    src: "/images/exterior-arrival.jpg",
    span: "standard",
  },
];

export const VERIFIED_PLATFORM_RATINGS = [
  {
    platform: "MakeMyTrip",
    score: "4.0 / 5",
    label: "Very Good",
    volume: "Based on 400+ verified traveler ratings",
    highlights: ["Near Hyderabad Airport", "Clean modern rooms", "Polite staff"],
  },
  {
    platform: "Justdial",
    score: "4.6 / 5",
    label: "Highly Rated",
    volume: "Based on local guest directory feedback",
    highlights: ["Shamshabad accessibility", "Helpful front desk", "Value boutique stay"],
  },
  {
    platform: "Google Business Profile",
    score: "Live Sync Pending",
    label: "Verified Profile Linked",
    volume: "View live guest reviews directly on Google",
    highlights: ["Official GBP listing", "Direct map & directions", "Authentic guest photos"],
    url: "https://share.google/yyH5UIMCqKp87GqP3",
  },
];
