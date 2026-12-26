"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import {
  AMENITIES,
  FAQS,
  MEAL_HIGHLIGHTS,
  PROPERTIES,
  SITE_CONFIG,
  WEEKLY_MENU_PREVIEW,
} from "@/data/pg-data";
import type {
  AmenityItem,
  FaqItem,
  MealHighlight,
  PropertyData,
  SiteConfigData,
  WeeklyMenuDay,
} from "@/types/pg";

export { applyBrandName } from "@/lib/format";

export interface LivePgState {
  siteConfig: SiteConfigData;
  properties: PropertyData[];
  amenities: AmenityItem[];
  mealHighlights: MealHighlight[];
  weeklyMenu: WeeklyMenuDay[];
  faqs: FaqItem[];
  refresh: () => Promise<void>;
}

const DEFAULT_STATE: Omit<LivePgState, "refresh"> = {
  siteConfig: {
    ...SITE_CONFIG,
    loyaltyPerk: { ...SITE_CONFIG.loyaltyPerk },
  },
  properties: PROPERTIES,
  amenities: AMENITIES,
  mealHighlights: MEAL_HIGHLIGHTS,
  weeklyMenu: WEEKLY_MENU_PREVIEW,
  faqs: FAQS,
};

const PgDataContext = createContext<LivePgState>({
  ...DEFAULT_STATE,
  refresh: async () => {},
});

export function PgDataProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState(DEFAULT_STATE);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/pgs", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setState({
        siteConfig: data.siteConfig ?? DEFAULT_STATE.siteConfig,
        properties:
          Array.isArray(data.properties) && data.properties.length >= 2
            ? data.properties
            : DEFAULT_STATE.properties,
        amenities: Array.isArray(data.amenities)
          ? data.amenities
          : DEFAULT_STATE.amenities,
        mealHighlights:
          Array.isArray(data.mealHighlights) && data.mealHighlights.length === 3
            ? data.mealHighlights
            : DEFAULT_STATE.mealHighlights,
        weeklyMenu: Array.isArray(data.weeklyMenu)
          ? data.weeklyMenu
          : DEFAULT_STATE.weeklyMenu,
        faqs: Array.isArray(data.faqs) ? data.faqs : DEFAULT_STATE.faqs,
      });
    } catch {
      // Keep default fallback silently if offline
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void refresh();
    }, 0);
    return () => clearTimeout(id);
  }, [refresh]);

  useEffect(() => {
    const brand = state.siteConfig.brandName?.trim() || "PG Hub";
    const girls = state.properties.find((p) => p.id === "girls-rohini");
    const boys = state.properties.find((p) => p.id === "boys-ranibagh");

    let nextTitle = `${brand} — ${girls?.name || "Girls PG"} in ${girls?.area || "Rohini"} & ${boys?.name || "Boys PG"} in ${boys?.area || "Rani Bagh"}, Delhi`;

    if (pathname.startsWith("/girls-pg")) {
      nextTitle = `${girls?.name || "Girls PG"} in ${girls?.area || "Rohini"}, Delhi | ${brand}`;
    } else if (pathname.startsWith("/boys-pg")) {
      nextTitle = `${boys?.name || "Boys PG"} in ${boys?.area || "Rani Bagh"}, Delhi | ${brand}`;
    } else if (pathname.startsWith("/contact")) {
      nextTitle = `Contact Us · 24/7 Enquiries & Visits | ${brand}`;
    } else if (pathname.startsWith("/admin")) {
      nextTitle = `Owner Admin Panel | ${brand}`;
    }

    document.title = nextTitle;
  }, [pathname, state.siteConfig.brandName, state.properties]);

  const value = useMemo(() => ({ ...state, refresh }), [state, refresh]);

  return (
    <PgDataContext.Provider value={value}>{children}</PgDataContext.Provider>
  );
}

export function usePgData() {
  return useContext(PgDataContext);
}
