import React from "react";
import type { NearbyPlace } from "@/types/pg";
import { getPlaceIcon } from "@/lib/icons";

export function NearbyPlacesGrid({
  places,
  showDistance = false,
}: {
  places: NearbyPlace[];
  showDistance?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {places.map((place, idx) => {
        const Icon = getPlaceIcon(place.id);
        return (
          <div
            key={`${place.id}-${idx}`}
            className="flex items-start gap-3 rounded-2xl border border-[#D9E8F5] bg-white p-3.5"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#1F6FD6]">
              <Icon className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#0E1418] truncate">
                {place.label}
              </p>
              <p className="text-[11px] text-[#526373] leading-snug">
                {place.name}
              </p>
              {showDistance && (
                <p className="mt-0.5 text-[10px] font-semibold text-[#EE5428]">
                  {place.distance}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
