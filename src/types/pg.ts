export type PgId = "girls-rohini" | "boys-ranibagh";

export type AmenityCategory =
  | "all"
  | "essentials"
  | "food"
  | "care"
  | "security";

export type AmenityIconKey =
  | "utensils"
  | "wifi"
  | "sparkles"
  | "clock"
  | "droplets"
  | "thermometer"
  | "flame"
  | "cctv"
  | "washing"
  | "refrigerator"
  | "spray"
  | "shield";

export type NearbyPlaceId =
  | "metro"
  | "bus"
  | "gym"
  | "park"
  | "hospital"
  | "market";

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  category: "Rooms" | "Common Area" | "Kitchen & Food" | "Washroom";
}

export interface RoomOption {
  id: "single" | "double" | "triple";
  name: string;
  occupancy: string;
  monthlyRent: number;
  depositNote: string;
  badge?: string;
  highlights: string[];
}

export interface NearbyPlace {
  id: NearbyPlaceId;
  label: string;
  name: string;
  distance: string;
}

export interface PropertyData {
  id: PgId;
  slug: string;
  path: "/girls-pg" | "/boys-pg";
  name: string;
  shortName: string;
  audience: string;
  area: string;
  city: string;
  tagline: string;
  shortDescription: string;
  introduction: string;
  accentHex: string;
  accentSoft: string;
  addressLine: string;
  landmarkNote: string;
  mapsQuery: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  addressConfirmed: boolean;
  availabilityBadge: string;
  houseRules: string[];
  rooms: RoomOption[];
  gallery: GalleryPhoto[];
  nearby: NearbyPlace[];
  whatsappMessage: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  icon: AmenityIconKey;
  category: Exclude<AmenityCategory, "all">;
  featured?: boolean;
}

export interface MealHighlight {
  id: "breakfast" | "lunch" | "dinner";
  title: string;
  time: string;
  subtitle: string;
  description: string;
  sampleItems: string[];
  image: string;
  alt: string;
}

export interface WeeklyMenuDay {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LoyaltyPerkData {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  disclaimer: string;
  image: string;
  alt: string;
}

export interface SiteConfigData {
  brandName: string;
  brandTagline: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  whatsappDisplay: string;
  availability: string;
  email: string;
  loyaltyPerk: LoyaltyPerkData;
}

export interface PgStoreData {
  siteConfig: SiteConfigData;
  properties: PropertyData[];
  amenities: AmenityItem[];
  mealHighlights: MealHighlight[];
  weeklyMenu: WeeklyMenuDay[];
  faqs: FaqItem[];
  updatedAt?: string;
}
