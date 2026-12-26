import type { ComponentType } from "react";
import {
  Bus,
  Cctv,
  Clock,
  Droplets,
  Dumbbell,
  Flame,
  Hospital,
  MapPin,
  Refrigerator,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  SprayCan,
  Thermometer,
  TrainFront,
  Trees,
  Utensils,
  WashingMachine,
  Wifi,
} from "lucide-react";
import type { AmenityIconKey, NearbyPlaceId } from "@/types/pg";

export const PLACE_ICONS: Record<
  NearbyPlaceId,
  ComponentType<{ className?: string }>
> = {
  metro: TrainFront,
  bus: Bus,
  gym: Dumbbell,
  park: Trees,
  hospital: Hospital,
  market: ShoppingBag,
};

export const AMENITY_ICONS: Record<
  AmenityIconKey,
  ComponentType<{ className?: string }>
> = {
  utensils: Utensils,
  wifi: Wifi,
  sparkles: Sparkles,
  clock: Clock,
  droplets: Droplets,
  thermometer: Thermometer,
  flame: Flame,
  cctv: Cctv,
  washing: WashingMachine,
  refrigerator: Refrigerator,
  spray: SprayCan,
  shield: ShieldCheck,
};

export function getPlaceIcon(id: NearbyPlaceId) {
  return PLACE_ICONS[id] ?? MapPin;
}
