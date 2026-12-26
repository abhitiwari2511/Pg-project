"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryPhoto } from "@/data/pg-data";
import { EDITORIAL_EASE } from "@/components/motion/motion-primitives";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | GalleryPhoto["category"])[] = [
  "All",
  "Rooms",
  "Common Area",
  "Kitchen & Food",
  "Washroom",
];

export function GalleryLightbox({
  photos,
  accentHex,
  pgTitle,
}: {
  photos: GalleryPhoto[];
  accentHex: string;
  pgTitle: string;
}) {
  const [filter, setFilter] = useState<"All" | GalleryPhoto["category"]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible =
    filter === "All" ? photos : photos.filter((p) => p.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((i) => (i === null ? 0 : (i + 1) % visible.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) =>
          i === null ? 0 : (i - 1 + visible.length) % visible.length,
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, visible.length]);

  const current = activeIndex !== null ? visible[activeIndex] : null;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setActiveIndex(null);
                }}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer sm:px-4 sm:py-2",
                  active
                    ? "text-white shadow-sm"
                    : "border border-[#D9E8F5] bg-white text-[#526373] hover:border-[#8ABFE8] hover:text-[#0E1418]",
                )}
                style={active ? { backgroundColor: accentHex } : undefined}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-[#526373]">
          {visible.length} photos · Click any photo to expand
        </span>
      </div>

      <motion.div
        layout
        className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#D9E8F5] bg-[#EAF4FC] text-left shadow-sm cursor-pointer",
                filter === "All" && idx === 0 && "sm:col-span-2 sm:aspect-[16/9]",
              )}
              aria-label={`Open ${photo.label} in lightbox`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1418]/72 via-transparent to-transparent opacity-85 transition group-hover:opacity-100" />
              <div className="absolute right-3.5 top-3.5 flex size-9 items-center justify-center rounded-full bg-white/85 text-[#0E1418] opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                <Expand className="size-4" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
                    {photo.category}
                  </span>
                  <span className="font-semibold text-sm sm:text-base">
                    {photo.label}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1418]/88 p-4 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-label={`${pgTitle} photo viewer`}
          >
            <div
              className="relative flex w-full max-w-5xl flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between text-white">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#96CCF5]">
                    {pgTitle} · {current.category} ({activeIndex + 1} /{" "}
                    {visible.length})
                  </p>
                  <p className="text-2xl font-bold tracking-tight">
                    {current.label}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-black/30 shadow-2xl sm:aspect-[16/10] sm:rounded-3xl">
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="92vw"
                  className="object-contain"
                />
                {visible.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + visible.length) % visible.length,
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:bg-[#EE5428] cursor-pointer sm:left-3 sm:size-11"
                    >
                      <ChevronLeft className="size-4 sm:size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % visible.length)
                      }
                      aria-label="Next photo"
                      className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:bg-[#EE5428] cursor-pointer sm:right-3 sm:size-11"
                    >
                      <ChevronRight className="size-4 sm:size-5" />
                    </button>
                  </>
                )}
              </div>
              <p className="text-center text-xs text-white/65">
                Use ← / → arrow keys to browse or Esc to close
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
