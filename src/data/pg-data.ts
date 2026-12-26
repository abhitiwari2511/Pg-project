import type {
  AmenityItem,
  FaqItem,
  MealHighlight,
  PropertyData,
  SiteConfigData,
  WeeklyMenuDay,
} from "@/types/pg";
export type {
  AmenityCategory,
  AmenityItem,
  FaqItem,
  GalleryPhoto,
  MealHighlight,
  NearbyPlace,
  PgId,
  PropertyData,
  RoomOption,
  WeeklyMenuDay,
} from "@/types/pg";
export { buildPhoneHref, buildWhatsAppHref } from "@/lib/format";

export const SITE_CONFIG: SiteConfigData = {
  brandName: "PG Hub",
  brandTagline: "Thoughtful living in North-West Delhi",
  /** Phone & WhatsApp carried from the reference listing (pg-hub-gules.vercel.app) — edit here to update site-wide */
  phone: "+911234567890",
  phoneDisplay: "+91 12345 67890",
  whatsapp: "911234567890",
  whatsappDisplay: "+91 12345 67890",
  availability: "24/7 Available · Calls & Visits Welcome",
  email: "hello@yourdomain.in",
  loyaltyPerk: {
    eyebrow: "A thank-you for calling us home",
    title: "Stay With Us for 2 Years.",
    highlight: "Let’s Celebrate Together!",
    description:
      "We treasure residents who build their routine with us over the long term. Residents who complete at least two continuous years of stay qualify for a special sponsored getaway.",
    disclaimer:
      "Sponsored trip eligibility, destination and dates are subject to PG Hub terms and conditions confirmed at onboarding.",
    image: "/images/loyalty-mountains.jpg",
    alt: "Golden hour scenic Himalayan foothills road representing the 2-year sponsored resident getaway",
  },
};

export const PROPERTIES: PropertyData[] = [
  {
    id: "girls-rohini",
    slug: "girls-pg",
    path: "/girls-pg",
    name: "Girls PG",
    shortName: "Girls PG · Rohini",
    audience: "For Women",
    area: "Rohini",
    city: "New Delhi",
    tagline: "Calm, secure & sun-filled living in Rohini.",
    shortDescription:
      "Thoughtfully furnished rooms for students and working women with homely khana, high-speed Wi-Fi, daily maid care and 24/7 support.",
    introduction:
      "Designed as a warm, secure home for women studying or working in North-West Delhi. Come back to freshly cooked ghar jaisa khana, spotless floors cleaned every morning, fast Wi-Fi for late-night study or calls, and round-the-clock care.",
    accentHex: "#DC4C73",
    accentSoft: "#FDECF1",
    addressLine: "Rohini Sector 7, Near Main Market, New Delhi – 110085",
    landmarkNote:
      "Clickable map opens Rohini Sector 7 — exact lane shared on visit booking",
    mapsQuery: "Rohini Sector 7, New Delhi, Delhi 110085",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rohini+Sector+7+New+Delhi+Delhi+110085",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Rohini%20Sector%207%2C%20New%20Delhi%20110085&t=&z=14&ie=UTF8&iwloc=&output=embed",
    addressConfirmed: false,
    availabilityBadge: "Few beds open",
    houseRules: [
      "CCTV monitored entry & common corridors",
      "24/7 resident assistance & power backup",
      "Homely vegetarian meals included daily",
      "Dedicated female housekeeping maid service",
      "Calm study-friendly quiet hours post 10:30 PM",
    ],
    rooms: [
      {
        id: "triple",
        name: "Triple Sharing",
        occupancy: "3 beds per room",
        monthlyRent: 8500,
        depositNote: "Indicative tariff · Confirm exact rent on call",
        highlights: [
          "Individual bed & wardrobe",
          "Study corner & high-speed Wi-Fi",
          "3 homely meals + daily maid",
        ],
      },
      {
        id: "double",
        name: "Double Sharing",
        occupancy: "2 beds per room",
        monthlyRent: 10500,
        depositNote: "Indicative tariff · Confirm exact rent on call",
        badge: "Most Popular",
        highlights: [
          "Spacious sunlit twin room",
          "Two study desks & storage",
          "3 homely meals + daily maid",
        ],
      },
      {
        id: "single",
        name: "Private Single",
        occupancy: "1 private room",
        monthlyRent: 15500,
        depositNote: "Indicative tariff · Confirm exact rent on call",
        highlights: [
          "Complete privacy & balcony light",
          "Full wardrobe & work desk",
          "3 homely meals + daily maid",
        ],
      },
    ],
    gallery: [
      {
        id: "g-bed",
        src: "/images/girls-bedroom.jpg",
        alt: "Sunlit Girls PG bedroom in Rohini with twin wooden beds and study desks",
        label: "Sunlit Twin Bedroom",
        category: "Rooms",
      },
      {
        id: "g-common",
        src: "/images/girls-common.jpg",
        alt: "Bright Girls PG shared lounge and reading area",
        label: "Common Lounge & Study",
        category: "Common Area",
      },
      {
        id: "g-kitchen",
        src: "/images/shared-kitchen.jpg",
        alt: "Clean live kitchen with induction cooktop, RO purifier and fridge",
        label: "Live Kitchen & RO",
        category: "Kitchen & Food",
      },
      {
        id: "g-washroom",
        src: "/images/girls-washroom.jpg",
        alt: "Sparkling clean modern Girls PG washroom with geyser",
        label: "Modern Washroom & Geyser",
        category: "Washroom",
      },
      {
        id: "g-breakfast",
        src: "/images/food-breakfast.jpg",
        alt: "Homely Indian aloo paratha breakfast with curd and masala chai",
        label: "Morning Paratha & Chai",
        category: "Kitchen & Food",
      },
      {
        id: "g-lunch",
        src: "/images/food-lunch.jpg",
        alt: "Freshly cooked dal tadka, jeera rice, roti and sabzi thali",
        label: "Ghar Jaisa Lunch Thali",
        category: "Kitchen & Food",
      },
    ],
    nearby: [
      {
        id: "metro",
        label: "Metro Station",
        name: "Rohini East / West (Red Line)",
        distance: "~5–10 min ride · confirm exact",
      },
      {
        id: "bus",
        label: "Bus Stand",
        name: "Outer Ring Road / Rohini Stop",
        distance: "Walking distance · confirm exact",
      },
      {
        id: "market",
        label: "Daily Market",
        name: "Local grocery & pharmacy lane",
        distance: "2–5 min walk",
      },
      {
        id: "gym",
        label: "Fitness Gym",
        name: "Nearby neighbourhood gyms",
        distance: "Short walk · confirm exact",
      },
      {
        id: "park",
        label: "Morning Park",
        name: "DDA Sector green park",
        distance: "5 min walk · confirm exact",
      },
      {
        id: "hospital",
        label: "Hospital",
        name: "Dr. Baba Saheb Ambedkar / clinics",
        distance: "Nearby · confirm exact",
      },
    ],
    whatsappMessage:
      "Hi PG Hub! I am interested in the Girls PG in Rohini. Please share exact address, current room availability, rent, and visit timings.",
  },
  {
    id: "boys-ranibagh",
    slug: "boys-pg",
    path: "/boys-pg",
    name: "Boys PG",
    shortName: "Boys PG · Rani Bagh",
    audience: "For Men",
    area: "Rani Bagh",
    city: "New Delhi",
    tagline: "Connected, comfortable & homely living in Rani Bagh.",
    shortDescription:
      "Clean, modern rooms for students and professionals in Rani Bagh with freshly cooked khana, fast Wi-Fi, daily housekeeping and 24/7 access.",
    introduction:
      "Set in the lively, well-connected neighbourhood of Rani Bagh, our Boys PG combines everyday comfort with zero-hassle living. Walk in to clean rooms, home-style meals three times a day, stable Wi-Fi for work and study, and supportive 24/7 management.",
    accentHex: "#1F6FD6",
    accentSoft: "#E8F2FD",
    addressLine: "Rani Bagh, Shakur Basti / Pitampura Side, New Delhi – 110034",
    landmarkNote:
      "Clickable map opens Rani Bagh — exact lane shared on visit booking",
    mapsQuery: "Rani Bagh, New Delhi, Delhi 110034",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rani+Bagh+New+Delhi+Delhi+110034",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Rani%20Bagh%2C%20New%20Delhi%20110034&t=&z=14&ie=UTF8&iwloc=&output=embed",
    addressConfirmed: false,
    availabilityBadge: "Accepting bookings",
    houseRules: [
      "24/7 availability & round-the-clock entry",
      "CCTV camera coverage across common areas",
      "High-speed Wi-Fi tuned for WFH & exams",
      "Fresh breakfast, lunch & dinner every day",
      "Daily floor & washroom cleaning by maid",
    ],
    rooms: [
      {
        id: "triple",
        name: "Triple Sharing",
        occupancy: "3 beds per room",
        monthlyRent: 8000,
        depositNote: "Indicative tariff · Confirm exact rent on call",
        highlights: [
          "Individual bed & lockable cupboard",
          "High-speed Wi-Fi & ventilation",
          "3 homely meals + daily maid",
        ],
      },
      {
        id: "double",
        name: "Double Sharing",
        occupancy: "2 beds per room",
        monthlyRent: 10000,
        depositNote: "Indicative tariff · Confirm exact rent on call",
        badge: "Most Popular",
        highlights: [
          "Walnut-finished twin bedroom",
          "Dedicated desks for work/study",
          "3 homely meals + daily maid",
        ],
      },
      {
        id: "single",
        name: "Private Single",
        occupancy: "1 private room",
        monthlyRent: 15000,
        depositNote: "Indicative tariff · Confirm exact rent on call",
        highlights: [
          "Quiet private room with natural light",
          "Ideal for working professionals",
          "3 homely meals + daily maid",
        ],
      },
    ],
    gallery: [
      {
        id: "b-bed",
        src: "/images/boys-bedroom.jpg",
        alt: "Modern Boys PG bedroom in Rani Bagh with walnut beds and study desks",
        label: "Furnished Twin Bedroom",
        category: "Rooms",
      },
      {
        id: "b-common",
        src: "/images/boys-common.jpg",
        alt: "Contemporary Boys PG lounge and dining common area",
        label: "Hangout & Study Lounge",
        category: "Common Area",
      },
      {
        id: "b-kitchen",
        src: "/images/shared-kitchen.jpg",
        alt: "Modern shared kitchen with induction, RO water and refrigerator",
        label: "Live Kitchen & Dining",
        category: "Kitchen & Food",
      },
      {
        id: "b-washroom",
        src: "/images/boys-washroom.jpg",
        alt: "Clean modern Boys PG washroom with stone tiles and hot water",
        label: "Spotless Washroom",
        category: "Washroom",
      },
      {
        id: "b-dinner",
        src: "/images/food-dinner.jpg",
        alt: "Homestyle Indian dinner with curry, rotis, pulao and raita",
        label: "Evening Dinner Spread",
        category: "Kitchen & Food",
      },
      {
        id: "b-lunch",
        src: "/images/food-lunch.jpg",
        alt: "Wholesome Indian lunch thali with dal, rice, sabzi and phulkas",
        label: "Fresh Daily Lunch",
        category: "Kitchen & Food",
      },
    ],
    nearby: [
      {
        id: "metro",
        label: "Metro Station",
        name: "Pitampura / Shakurpur (Red/Pink)",
        distance: "~5–10 min ride · confirm exact",
      },
      {
        id: "bus",
        label: "Bus Stand",
        name: "Rani Bagh Main Market Stop",
        distance: "Walking distance · confirm exact",
      },
      {
        id: "market",
        label: "Main Market",
        name: "Rani Bagh famous shopping market",
        distance: "3–5 min walk",
      },
      {
        id: "gym",
        label: "Fitness Gym",
        name: "Nearby local fitness centres",
        distance: "Short walk · confirm exact",
      },
      {
        id: "park",
        label: "Park",
        name: "Community green park",
        distance: "5 min walk · confirm exact",
      },
      {
        id: "hospital",
        label: "Hospital",
        name: "Nearby clinics & hospitals",
        distance: "Quick access · confirm exact",
      },
    ],
    whatsappMessage:
      "Hi PG Hub! I am interested in the Boys PG in Rani Bagh. Please share exact address, current room availability, rent, and visit timings.",
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: "khana",
    title: "Ghar Jaisa Khana",
    shortLabel: "Khana",
    description:
      "Freshly cooked breakfast, lunch & dinner straight from our live kitchen.",
    icon: "utensils",
    category: "food",
    featured: true,
  },
  {
    id: "wifi",
    title: "High-Speed Wi-Fi",
    shortLabel: "Wi-Fi",
    description:
      "Uninterrupted connectivity built for WFH calls, lectures and streaming.",
    icon: "wifi",
    category: "essentials",
    featured: true,
  },
  {
    id: "maid",
    title: "Daily Maid Service",
    shortLabel: "Maid",
    description:
      "Dedicated floor sweeping, mopping and everyday washroom cleaning.",
    icon: "sparkles",
    category: "care",
    featured: true,
  },
  {
    id: "support-24x7",
    title: "24/7 Available",
    shortLabel: "24/7",
    description:
      "Round-the-clock water, power support, access and responsive care.",
    icon: "clock",
    category: "security",
    featured: true,
  },
  {
    id: "ro-water",
    title: "RO Water Purifier",
    shortLabel: "RO Water",
    description:
      "Clean, chilled and safe purified drinking water on tap every hour.",
    icon: "droplets",
    category: "food",
  },
  {
    id: "geyser",
    title: "Geyser for Bathing",
    shortLabel: "Hot Water",
    description:
      "Instant hot water in washrooms for comfortable Delhi winter mornings.",
    icon: "thermometer",
    category: "essentials",
  },
  {
    id: "induction",
    title: "Induction Cooktop",
    shortLabel: "Induction",
    description:
      "Handy induction station for midnight chai, Maggi or quick snacks.",
    icon: "flame",
    category: "food",
  },
  {
    id: "cctv",
    title: "CCTV Camera Security",
    shortLabel: "CCTV",
    description:
      "Continuous camera surveillance covering entry points and corridors.",
    icon: "cctv",
    category: "security",
  },
  {
    id: "washing-machine",
    title: "Washing Machine",
    shortLabel: "Laundry",
    description:
      "Semi-automatic washing machine available on-site for easy weekly laundry.",
    icon: "washing",
    category: "care",
  },
  {
    id: "refrigerator",
    title: "Refrigerator",
    shortLabel: "Fridge",
    description:
      "Shared cooling space for fruits, milk, beverages and leftovers.",
    icon: "refrigerator",
    category: "food",
  },
  {
    id: "washroom-cleaning",
    title: "Washroom Cleaning",
    shortLabel: "Hygiene",
    description:
      "Sanitized daily by housekeeping staff so mornings always start fresh.",
    icon: "spray",
    category: "care",
  },
  {
    id: "live-kitchen",
    title: "Live Kitchen",
    shortLabel: "Live Kitchen",
    description:
      "Hygienic in-house cooking — meals prepared warm, never outsourced.",
    icon: "shield",
    category: "food",
  },
];

export const MEAL_HIGHLIGHTS: MealHighlight[] = [
  {
    id: "breakfast",
    title: "Breakfast",
    time: "7:30 – 9:30 AM",
    subtitle: "Warm mornings before college or work",
    description:
      "Start the day with freshly griddled parathas, poha or sandwiches paired with steaming masala chai and curd.",
    sampleItems: [
      "Aloo / Gobhi Paratha",
      "Masala Poha",
      "Fresh Curd & Pickle",
      "Hot Masala Chai",
    ],
    image: "/images/food-breakfast.jpg",
    alt: "Fresh stuffed aloo paratha with curd, pickle and masala chai",
  },
  {
    id: "lunch",
    title: "Lunch",
    time: "12:30 – 2:30 PM",
    subtitle: "Balanced homestyle thali & tiffin",
    description:
      "Wholesome dal tadka, seasonal vegetables, fragrant jeera rice and soft phulka rotis — light on the stomach, rich in comfort.",
    sampleItems: [
      "Dal Tadka / Rajma",
      "Seasonal Sabzi",
      "Soft Phulka Rotis",
      "Jeera Rice & Salad",
    ],
    image: "/images/food-lunch.jpg",
    alt: "Wholesome North Indian lunch thali with dal, rice, roti and sabzi",
  },
  {
    id: "dinner",
    title: "Dinner",
    time: "8:00 – 9:45 PM",
    subtitle: "Just like maa ke haath ka swaad",
    description:
      "Come home to warm gravies, comforting sabzi, hot rotis straight off the tawa, pulao and cooling raita every evening.",
    sampleItems: [
      "Paneer / Mix Veg",
      "Fresh Tawa Rotis",
      "Spiced Pulao / Khichdi",
      "Cucumber Raita",
    ],
    image: "/images/food-dinner.jpg",
    alt: "Comforting Indian dinner spread with curry, rotis, pulao and raita",
  },
];

export const WEEKLY_MENU_PREVIEW: WeeklyMenuDay[] = [
  {
    day: "Mon",
    breakfast: "Aloo Paratha + Curd + Chai",
    lunch: "Rajma Chawal + Salad",
    dinner: "Mix Veg + Dal + Roti",
  },
  {
    day: "Tue",
    breakfast: "Masala Poha + Chai",
    lunch: "Kadi Pakora + Rice + Roti",
    dinner: "Matar Paneer + Roti + Raita",
  },
  {
    day: "Wed",
    breakfast: "Bread Omelette / Toast + Tea",
    lunch: "Chole + Jeera Rice",
    dinner: "Aloo Gobhi + Dal Fry + Roti",
  },
  {
    day: "Thu",
    breakfast: "Gobhi Paratha + Butter + Chai",
    lunch: "Yellow Dal + Bhindi + Roti",
    dinner: "Soyabean Curry + Pulao",
  },
  {
    day: "Fri",
    breakfast: "Upma / Sandwich + Tea",
    lunch: "Dal Makhani + Rice + Roti",
    dinner: "Seasonal Sabzi + Paratha",
  },
  {
    day: "Sat",
    breakfast: "Puri Sabzi + Tea",
    lunch: "Comfort Khichdi + Curd",
    dinner: "Shahi Paneer + Roti + Sweet",
  },
  {
    day: "Sun",
    breakfast: "Stuffed Paneer Paratha",
    lunch: "Veg Biryani + Raita",
    dinner: "Light Dal + Aloo Jeera + Roti",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "both-pgs",
    question: "Are the Girls PG and Boys PG in separate buildings?",
    answer:
      "Yes — completely separate residences in two great North-West Delhi neighbourhoods: our Girls PG is in Rohini and our Boys PG is in Rani Bagh. Each has its own dedicated gallery, rooms and local landmarks.",
  },
  {
    id: "included",
    question: "Is khana, Wi-Fi and maid cleaning included in the stay?",
    answer:
      "Yes! Fresh homely meals (breakfast, lunch & dinner), high-speed Wi-Fi, daily floor & washroom cleaning by our maid, RO drinking water, geyser, refrigerator, washing machine and CCTV security are all part of life at PG Hub.",
  },
  {
    id: "availability",
    question: "Are you really available 24/7 for enquiries and resident help?",
    answer:
      "Absolutely. We offer round-the-clock support for residents and welcome WhatsApp messages or visit coordination anytime. Use the Call Now or WhatsApp buttons to reach us directly.",
  },
  {
    id: "visit",
    question: "How do I get the exact street address and visit the rooms?",
    answer:
      "Every address card on the website is clickable and opens Google Maps for the neighbourhood (Rohini or Rani Bagh). Tap 'Schedule a Visit' or message us on WhatsApp and we will share the exact lane pin and book your walkthrough.",
  },
  {
    id: "trip",
    question: "How does the 2-year sponsored trip perk work?",
    answer:
      "Residents who stay continuously with PG Hub for at least two years qualify for a special sponsored trip as our thank-you. Final terms, destination options and dates are confirmed during onboarding.",
  },
];

export const MARQUEE_ITEMS = [
  "Ghar Jaisa Khana",
  "High-Speed Wi-Fi",
  "Daily Maid Service",
  "24/7 Available",
  "Girls PG · Rohini",
  "Boys PG · Rani Bagh",
  "Live Kitchen",
  "RO Purified Water",
  "CCTV Security",
  "Geyser Hot Water",
  "Washing Machine",
  "2-Year Trip Perk",
];
