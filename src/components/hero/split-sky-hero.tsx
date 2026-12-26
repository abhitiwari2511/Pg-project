"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { RevealLine } from "@/components/motion/motion-primitives";

export function SplitSkyHero({
  badge,
  titleTop,
  titleAccent,
  description,
  accentHex,
  tintGradient,
  chips,
  rightContent,
  backgroundImage,
  backgroundAlt,
}: {
  badge: React.ReactNode;
  titleTop: string;
  titleAccent: string;
  description: string;
  accentHex: string;
  tintGradient: string;
  chips?: {
    icon: React.ComponentType<{
      className?: string;
      style?: React.CSSProperties;
    }>;
    label: string;
  }[];
  rightContent: React.ReactNode;
  backgroundImage?: string;
  backgroundAlt?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Subtle multi-plane parallax without repeating the homepage centered cloud-zoom
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const skyScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const cloudX = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-[#D9E8F5] pt-24 pb-12 sm:pt-32 sm:pb-20 lg:pb-24"
    >
      {/* Parallax Sky / Residence Atmosphere */}
      <motion.div
        style={{ y: skyY, scale: skyScale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={backgroundImage || "/images/sky-clouds-hero.jpg"}
          alt={backgroundAlt || "Bright sunlit sky with soft clouds"}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{ background: tintGradient }}
        />
      </motion.div>

      {/* Soft drifting cloud billow on the bottom edge */}
      <motion.div
        aria-hidden="true"
        style={{ x: cloudX }}
        className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-[65vw] rounded-full bg-white/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-12 h-48 w-[45vw] rounded-full bg-white/65 blur-3xl animate-cloud-reverse"
      />

      {/* Asymmetric Left/Right Split Content (no Back button!) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">{badge}</div>

            <h1 className="mt-4 text-[clamp(2.25rem,5.4vw,4.55rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#0E1418] drop-shadow-[0_2px_20px_rgba(255,255,255,0.65)] sm:mt-5">
              <RevealLine delay={0.04}>{titleTop}</RevealLine>
              <RevealLine delay={0.12}>
                <span
                  className="font-display italic font-normal text-[1.12em]"
                  style={{ color: accentHex }}
                >
                  {titleAccent}
                </span>
              </RevealLine>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed text-[#1E3142] sm:text-base drop-shadow-[0_1px_12px_rgba(255,255,255,0.8)]">
              {description}
            </p>

            {chips && chips.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {chips.map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0E1418] shadow-xs backdrop-blur-md"
                  >
                    <item.icon
                      className="size-3.5"
                      style={{ color: accentHex }}
                    />
                    {item.label}
                  </span>
                ))}
              </div>
            )}
          </div>

          <motion.div
            style={{ y: rightY }}
            className="lg:col-span-5 will-change-transform"
          >
            {rightContent}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
