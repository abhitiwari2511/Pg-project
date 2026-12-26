"use client";

import React from "react";
import { splitBrandName } from "@/lib/format";
import { usePgData } from "@/components/providers/pg-data-provider";

const PETAL_DEGREES = [0, 45, 90, 135, 180, 225, 270, 315];

export function BrandMark() {
  const { siteConfig } = usePgData();
  const { first, rest } = splitBrandName(siteConfig.brandName);

  return (
    <span className="inline-flex items-center gap-2.5 group">
      <span className="relative flex size-8 items-center justify-center transition-transform duration-300 group-hover:rotate-12">
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          {PETAL_DEGREES.map((deg) => (
            <circle
              key={deg}
              cx={16 + Math.cos((deg * Math.PI) / 180) * 9.5}
              cy={16 + Math.sin((deg * Math.PI) / 180) * 9.5}
              r={2.9}
              fill="#EE5428"
            />
          ))}
          <circle cx="16" cy="16" r="2.2" fill="#EE5428" opacity="0.45" />
        </svg>
      </span>
      <span className="text-[16px] font-bold tracking-tight text-[#0E1418]">
        {first} {rest && <span className="text-[#EE5428]">{rest}</span>}
      </span>
    </span>
  );
}
