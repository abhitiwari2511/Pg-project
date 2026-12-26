"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AMENITY_ICONS } from "@/lib/icons";
import type { AmenityCategory } from "@/types/pg";
import { usePgData } from "@/components/providers/pg-data-provider";
import { Badge } from "@/components/ui/badge";
import { EDITORIAL_EASE, SectionReveal } from "@/components/motion/motion-primitives";
import { cn } from "@/lib/utils";

const CATEGORIES: { id: AmenityCategory; label: string }[] = [
  { id: "all", label: "All Facilities (12)" },
  { id: "food", label: "Khana & Kitchen" },
  { id: "care", label: "Maid & Laundry" },
  { id: "essentials", label: "Everyday Essentials" },
  { id: "security", label: "24/7 & Security" },
];

export function AmenitiesGrid({
  title = "Everything everyday, thoughtfully handled.",
  subtitle = "Every facility below is offered across both our Girls PG in Rohini and Boys PG in Rani Bagh.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const { amenities } = usePgData();
  const [category, setCategory] = useState<AmenityCategory>("all");

  const filtered =
    category === "all"
      ? amenities
      : amenities.filter((item) => item.category === category);

  return (
    <section id="amenities" className="overflow-x-clip py-20 sm:py-28 bg-[#F5FAFE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Badge variant="default">Complete Checklist</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-[#0E1418] sm:text-5xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526373] sm:text-[15px]">
              {subtitle}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter amenities"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-xs font-semibold tracking-tight transition cursor-pointer",
                    active
                      ? "text-white"
                      : "border border-[#D9E8F5] bg-white text-[#526373] hover:border-[#8ABFE8] hover:text-[#0E1418]",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="amenity-filter-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#0E1418]"
                    />
                  )}
                  <span className="relative z-10">
                    {cat.id === "all"
                      ? `All Facilities (${amenities.length})`
                      : cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </SectionReveal>

        <motion.div
          layout
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const Icon = AMENITY_ICONS[item.icon];
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.02,
                    ease: EDITORIAL_EASE,
                  }}
                  className={cn(
                    "group relative flex flex-col rounded-3xl border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-24px_rgba(24,78,132,0.28)]",
                    item.featured
                      ? "border-[#EE5428]/30 shadow-[0_12px_30px_-20px_rgba(238,84,40,0.22)]"
                      : "border-[#D9E8F5]",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex size-11 items-center justify-center rounded-2xl transition-colors duration-300",
                        item.featured
                          ? "bg-[#FFF0EB] text-[#EE5428] group-hover:bg-[#EE5428] group-hover:text-white"
                          : "bg-[#EAF4FC] text-[#1F6FD6] group-hover:bg-[#0E1418] group-hover:text-white",
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[#8CA2B5]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[16px] font-bold tracking-tight text-[#0E1418]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#526373]">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
