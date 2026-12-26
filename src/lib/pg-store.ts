import fs from "node:fs";
import path from "node:path";
import {
  AMENITIES,
  FAQS,
  MEAL_HIGHLIGHTS,
  PROPERTIES,
  SITE_CONFIG,
  WEEKLY_MENU_PREVIEW,
} from "@/data/pg-data";
import type { PgStoreData } from "@/types/pg";

const STORE_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(STORE_DIR, "pg-store.json");

export function getDefaultStore(): PgStoreData {
  return {
    siteConfig: {
      ...SITE_CONFIG,
      loyaltyPerk: { ...SITE_CONFIG.loyaltyPerk },
    },
    properties: structuredClone(PROPERTIES),
    amenities: structuredClone(AMENITIES),
    mealHighlights: structuredClone(MEAL_HIGHLIGHTS),
    weeklyMenu: structuredClone(WEEKLY_MENU_PREVIEW),
    faqs: structuredClone(FAQS),
  };
}

export function readPgStore(): PgStoreData {
  const defaults = getDefaultStore();
  try {
    if (!fs.existsSync(STORE_PATH)) return defaults;
    const raw = fs.readFileSync(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<PgStoreData>;
    return {
      siteConfig: {
        ...defaults.siteConfig,
        ...(parsed.siteConfig ?? {}),
        loyaltyPerk: {
          ...defaults.siteConfig.loyaltyPerk,
          ...(parsed.siteConfig?.loyaltyPerk ?? {}),
        },
      },
      properties:
        Array.isArray(parsed.properties) && parsed.properties.length >= 2
          ? parsed.properties
          : defaults.properties,
      amenities: Array.isArray(parsed.amenities)
        ? parsed.amenities
        : defaults.amenities,
      mealHighlights:
        Array.isArray(parsed.mealHighlights) &&
        parsed.mealHighlights.length === 3
          ? parsed.mealHighlights
          : defaults.mealHighlights,
      weeklyMenu: Array.isArray(parsed.weeklyMenu)
        ? parsed.weeklyMenu
        : defaults.weeklyMenu,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : defaults.faqs,
      updatedAt: parsed.updatedAt,
    };
  } catch {
    return defaults;
  }
}

export function sanitizeStoreInput(payload: unknown): PgStoreData | null {
  if (!payload || typeof payload !== "object") return null;
  const data = payload as Partial<PgStoreData>;
  if (!data.siteConfig || !Array.isArray(data.properties)) return null;
  if (data.properties.length < 2) return null;

  return {
    siteConfig: data.siteConfig,
    properties: data.properties,
    amenities: Array.isArray(data.amenities) ? data.amenities : [],
    mealHighlights: Array.isArray(data.mealHighlights)
      ? data.mealHighlights
      : getDefaultStore().mealHighlights,
    weeklyMenu: Array.isArray(data.weeklyMenu) ? data.weeklyMenu : [],
    faqs: Array.isArray(data.faqs) ? data.faqs : [],
    updatedAt: new Date().toISOString(),
  };
}

export function writePgStore(data: PgStoreData): PgStoreData {
  fs.mkdirSync(STORE_DIR, { recursive: true });
  const stamped: PgStoreData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  const tmp = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(stamped, null, 2), "utf8");
  fs.renameSync(tmp, STORE_PATH);
  return stamped;
}

export function resetPgStore(): PgStoreData {
  try {
    if (fs.existsSync(STORE_PATH)) fs.unlinkSync(STORE_PATH);
  } catch {
    // ignore missing file
  }
  return getDefaultStore();
}
