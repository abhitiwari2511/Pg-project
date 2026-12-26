"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  Clock,
  MapPin,
  Sparkles,
  Utensils,
  Wifi,
} from "lucide-react";
import { usePgData } from "@/components/providers/pg-data-provider";
import { RevealLine } from "@/components/motion/motion-primitives";
import { cn } from "@/lib/utils";

function Butterfly({
  className,
  size = 38,
  flip = false,
}: {
  className?: string;
  size?: number;
  flip?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size * 0.78}
      viewBox="0 0 60 46"
      fill="none"
      aria-hidden="true"
      className={cn("drop-shadow-[0_8px_12px_rgba(24,60,100,0.22)]", className)}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <g className="animate-wing-flap">
        {/* Left monarch wings */}
        <path
          d="M28 24 C20 6, 4 2, 2 14 C1 22, 12 28, 26 26 Z"
          fill="#F58D2E"
          stroke="#1C1917"
          strokeWidth="2.4"
        />
        <path
          d="M27 26 C18 28, 8 36, 13 42 C18 46, 26 39, 28 28 Z"
          fill="#E87420"
          stroke="#1C1917"
          strokeWidth="2.2"
        />
        <circle cx="9" cy="11" r="1.4" fill="#FFF" />
        <circle cx="6" cy="17" r="1.2" fill="#FFF" />
        {/* Right monarch wings */}
        <path
          d="M32 24 C40 6, 56 2, 58 14 C59 22, 48 28, 34 26 Z"
          fill="#F58D2E"
          stroke="#1C1917"
          strokeWidth="2.4"
        />
        <path
          d="M33 26 C42 28, 52 36, 47 42 C42 46, 34 39, 32 28 Z"
          fill="#E87420"
          stroke="#1C1917"
          strokeWidth="2.2"
        />
        <circle cx="51" cy="11" r="1.4" fill="#FFF" />
        <circle cx="54" cy="17" r="1.2" fill="#FFF" />
      </g>
      <ellipse cx="30" cy="25" rx="2.4" ry="8.5" fill="#1C1917" />
    </svg>
  );
}

export function CloudEntranceHero() {
  const { siteConfig, properties } = usePgData();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const p = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Layer 0: Sky & clouds subtle depth parallax
  const skyScale = useTransform(p, [0, 0.5, 1], [1.03, 1.14, 1.2]);
  const skyY = useTransform(p, [0, 0.6], ["0%", "-10%"]);
  const skyOpacity = useTransform(p, [0.42, 0.66], [1, 0]);

  // Butterflies drift gracefully apart & upward as you descend into the PG
  const bfLeftX = useTransform(p, [0, 0.36], ["0px", "-120px"]);
  const bfLeftY = useTransform(p, [0, 0.36], ["0px", "-150px"]);
  const bfRightX = useTransform(p, [0, 0.36], ["0px", "140px"]);
  const bfRightY = useTransform(p, [0, 0.36], ["0px", "-130px"]);
  const bfOpacity = useTransform(p, [0, 0.22, 0.35], [1, 0.9, 0]);

  // Beat 0: Convix-style centered sky headline & CTA
  const heroTextY = useTransform(p, [0, 0.24], [0, -90]);
  const heroTextScale = useTransform(p, [0, 0.24], [1, 0.92]);
  const heroTextOpacity = useTransform(p, [0, 0.16, 0.27], [1, 1, 0]);
  const heroTextPointer = useTransform(heroTextOpacity, (v) =>
    v > 0.2 ? "auto" : "none",
  );

  // Peeking bottom white dashboard dock (Convix signature!)
  const dockY = useTransform(p, [0, 0.2], [0, 120]);
  const dockOpacity = useTransform(p, [0, 0.14, 0.24], [1, 0.8, 0]);

  // Parting cloud curtains revealing the sunlit PG exterior
  const leftCloudX = useTransform(p, [0.14, 0.44], ["-8%", "-110%"]);
  const rightCloudX = useTransform(p, [0.14, 0.44], ["8%", "110%"]);
  const curtainOpacity = useTransform(p, [0.06, 0.24, 0.48], [0, 0.95, 0]);

  // Beat 1 -> Beat 2: PG Exterior rises from below, frames, then ZOOMS through the front door (50% 71%)!
  const exteriorOpacity = useTransform(p, [0.14, 0.3, 0.56, 0.72], [0, 1, 1, 0]);
  const exteriorY = useTransform(p, [0.14, 0.34, 0.5], ["28%", "0%", "0%"]);
  const exteriorScale = useTransform(p, [0.14, 0.36, 0.5, 0.72], [0.84, 1, 1.06, 3.6]);
  const exteriorRadius = useTransform(p, [0.32, 0.5], ["32px", "0px"]);

  // Subtle doorstep welcome pill during Beat 1
  const doorstepOpacity = useTransform(p, [0.28, 0.37, 0.49, 0.56], [0, 1, 1, 0]);
  const doorstepY = useTransform(p, [0.28, 0.37, 0.56], [24, 0, -28]);

  // Beat 2 -> Beat 3: Interior Lounge opens seamlessly behind the front door zoom!
  const interiorOpacity = useTransform(p, [0.54, 0.72, 1], [0, 1, 1]);
  const interiorScale = useTransform(p, [0.54, 0.86, 1], [1.22, 1.02, 1]);

  // Beat 3: Floating Convix-style white glass PG cards settle around the interior
  const insideCardsOpacity = useTransform(p, [0.7, 0.84, 1], [0, 1, 1]);
  const insideCardsY = useTransform(p, [0.7, 0.85], [32, 0]);
  const insideCardsPointer = useTransform(insideCardsOpacity, (v) =>
    v > 0.2 ? "auto" : "none",
  );

  // Subtle white sunlit doorway flash right at the threshold crossing (~0.58–0.68)
  const portalFlash = useTransform(p, [0.54, 0.62, 0.72], [0, 0.35, 0]);

  // Fade out the centered scroll cue once user starts entering
  const scrollCueOpacity = useTransform(p, [0, 0.14], [1, 0]);
  const scrollCuePointer = useTransform(scrollCueOpacity, (v) =>
    v > 0.2 ? "auto" : "none",
  );

  const girlsPg = properties[0];
  const boysPg = properties[1];

  return (
    <section ref={containerRef} className="relative h-[330vh] w-full bg-[#5CA5E8]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-sky-canvas">
        {/* === LAYER 0: FULL-BLEED SUNLIT SKY & CLOUDS === */}
        <motion.div
          style={{ scale: skyScale, y: skyY, opacity: skyOpacity }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/sky-clouds-hero.jpg"
            alt="Bright cerulean sky with sunlit fluffy white clouds"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Subtle upper clearing veil for ultra-crisp dark typography */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#69AEEA]/22 via-transparent to-white/30" />
        </motion.div>

        {/* Soft ambient animated cloud wisps drifting across bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-[55vw] rounded-full bg-white/60 blur-3xl animate-cloud-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-12 h-64 w-[52vw] rounded-full bg-white/55 blur-3xl animate-cloud-reverse"
        />

        {/* === LAYER 1: DELICATE FLUTTERING BUTTERFLIES (Convix airy nod) === */}
        <motion.div
          style={{ opacity: bfOpacity }}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          <motion.div
            style={{ x: bfLeftX, y: bfLeftY }}
            className="absolute left-[14%] bottom-[22%] hidden sm:block"
          >
            <div className="animate-butterfly-glide">
              <Butterfly size={42} />
            </div>
          </motion.div>
          <motion.div
            style={{ x: bfLeftX, y: bfRightY }}
            className="absolute left-[26%] bottom-[13%]"
          >
            <div
              className="animate-butterfly-glide"
              style={{ animationDelay: "1.4s" }}
            >
              <Butterfly size={32} flip />
            </div>
          </motion.div>
          <motion.div
            style={{ x: bfRightX, y: bfLeftY }}
            className="absolute right-[24%] top-[48%] hidden md:block"
          >
            <div
              className="animate-butterfly-glide"
              style={{ animationDelay: "0.7s" }}
            >
              <Butterfly size={46} flip />
            </div>
          </motion.div>
          <motion.div
            style={{ x: bfRightX, y: bfRightY }}
            className="absolute right-[13%] bottom-[24%]"
          >
            <div
              className="animate-butterfly-glide"
              style={{ animationDelay: "2.1s" }}
            >
              <Butterfly size={36} />
            </div>
          </motion.div>
        </motion.div>

        {/* === LAYER 2: PG EXTERIOR VILLA (Rises from clouds → Zooms straight into the wooden door!) === */}
        <motion.div
          style={{
            opacity: exteriorOpacity,
            y: exteriorY,
            scale: exteriorScale,
            borderRadius: exteriorRadius,
            transformOrigin: "50% 71%",
          }}
          className="absolute inset-0 z-20 overflow-hidden shadow-[0_32px_90px_-28px_rgba(18,52,92,0.45)] will-change-transform"
        >
          <Image
            src="/images/pg-exterior-day.jpg"
            alt={`Sunlit modern ${siteConfig.brandName} house exterior against blue sky with clouds`}
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          {/* Crisp sunlit frame tint */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1F5A92]/15 via-transparent to-[#0E1418]/28" />
        </motion.div>

        {/* Doorstep floating caption pill while viewing the exterior */}
        <motion.div
          style={{ opacity: doorstepOpacity, y: doorstepY }}
          className="pointer-events-none absolute inset-x-0 top-20 z-30 flex justify-center px-3 sm:top-24 sm:px-4"
        >
          <div className="inline-flex max-w-md flex-col items-center gap-1.5 rounded-3xl border border-white/80 bg-white/88 px-4 py-3 text-center shadow-[0_24px_56px_-22px_rgba(14,20,24,0.3)] backdrop-blur-xl sm:gap-2 sm:px-6 sm:py-4">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#EE5428] sm:text-[11px] sm:tracking-[0.18em]">
              <span className="size-1.5 rounded-full bg-[#EE5428]" />
              Keep Scrolling To Step Inside
            </span>
            <p className="text-lg font-bold tracking-tight text-[#0E1418] sm:text-2xl">
              Come right through{" "}
              <span className="font-display italic font-normal text-[1.22em] text-[#1F6FD6]">
                our front door.
              </span>
            </p>
          </div>
        </motion.div>

        {/* === PARTING MISTY CLOUD CURTAINS === */}
        <motion.div
          aria-hidden="true"
          style={{ x: leftCloudX, opacity: curtainOpacity }}
          className="pointer-events-none absolute -left-[12%] inset-y-0 z-25 w-[68vw] rounded-full bg-gradient-to-r from-white via-white/95 to-white/0 blur-2xl"
        />
        <motion.div
          aria-hidden="true"
          style={{ x: rightCloudX, opacity: curtainOpacity }}
          className="pointer-events-none absolute -right-[12%] inset-y-0 z-25 w-[68vw] rounded-full bg-gradient-to-l from-white via-white/95 to-white/0 blur-2xl"
        />

        {/* Sunlit portal glow flash as you cross the front door */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: portalFlash }}
          className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(circle_at_50%_68%,#FFFFFF,rgba(255,248,236,0.75)_45%,transparent_75%)]"
        />

        {/* === LAYER 3: SUNLIT PG INTERIOR LOUNGE (Inside the door!) === */}
        <motion.div
          style={{ opacity: interiorOpacity, scale: interiorScale }}
          className="absolute inset-0 z-22 overflow-hidden will-change-transform"
        >
          <Image
            src="/images/girls-common.jpg"
            alt={`Inside ${siteConfig.brandName} bright sunlit common living and study lounge`}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Soft bright sky wash so floating white glass cards read super clean */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#EFF7FD]/45 via-[#0E1418]/12 to-[#0E1418]/45" />
        </motion.div>

        {/* === LAYER 4: BEAT 0 — CONVIX SKY HERO TEXT === */}
        <motion.div
          style={{
            opacity: heroTextOpacity,
            y: heroTextY,
            scale: heroTextScale,
            pointerEvents: heroTextPointer,
          }}
          className="relative z-30 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-4 pt-20 pb-48 text-center sm:pt-16 sm:pb-44 md:pb-36"
        >
          {/* Floating white pill eyebrow */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/90 bg-white/95 px-3.5 py-1.5 shadow-[0_12px_28px_-14px_rgba(24,78,132,0.38)] backdrop-blur-md sm:px-4">
            <span className="size-2 shrink-0 rounded-full bg-[#EE5428]" />
            <span className="truncate text-[11px] font-semibold tracking-tight text-[#0E1418] sm:text-xs">
              {siteConfig.brandName} · {girlsPg.area} &amp; {boysPg.area}
            </span>
          </div>

          {/* Crisp sans + italic Instrument Serif headline */}
          <h1 className="mt-4 text-[clamp(2.3rem,7.2vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#0E1418] drop-shadow-[0_2px_24px_rgba(255,255,255,0.55)] sm:mt-6">
            <RevealLine delay={0.05}>
              Your{" "}
              <span className="font-display italic font-normal text-[1.12em] tracking-[-0.01em] text-[#0E1418]">
                Home
              </span>{" "}
              Away
            </RevealLine>
            <RevealLine delay={0.14}>
              from{" "}
              <span className="font-display italic font-normal text-[1.1em] tracking-[-0.01em]">
                home.
              </span>
            </RevealLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-3.5 max-w-md text-[13.5px] font-medium leading-relaxed text-[#1A2B3A] sm:mt-5 sm:max-w-lg sm:text-base drop-shadow-[0_1px_12px_rgba(255,255,255,0.75)]"
          >
            Bright, homely Girls PG in Rohini &amp; Boys PG in Rani Bagh —{" "}
            <em>ghar jaisa khana</em>, high-speed Wi-Fi, daily maid &amp; 24/7
            care.
          </motion.p>

          {/* Iconic Obsidian dark pill button + quick Girls/Boys white pills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-5 flex w-full max-w-sm flex-col items-center justify-center gap-2.5 sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-3"
          >
            <a
              href="#our-pgs"
              className="group inline-flex h-11 items-center justify-center gap-2.5 rounded-full bg-[#0E1418] pl-6 pr-1.5 text-[13.5px] font-semibold text-white shadow-[0_18px_36px_-14px_rgba(14,20,24,0.65)] transition hover:bg-[#1E2A33] sm:h-12 sm:gap-3 sm:pl-7 sm:pr-2 sm:text-sm"
            >
              <span>Explore Our PGs</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-white/14 transition-transform group-hover:translate-x-0.5">
                <ChevronRight className="size-4" />
              </span>
            </a>

            <div className="flex w-full items-center justify-center gap-2 sm:w-auto sm:gap-3">
              <Link
                href="/girls-pg"
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-white/90 bg-white/88 px-3 text-xs font-semibold text-[#0E1418] shadow-[0_12px_28px_-14px_rgba(24,78,132,0.3)] backdrop-blur-md transition hover:bg-white sm:h-12 sm:flex-none sm:gap-2 sm:px-5 sm:text-sm"
              >
                <span className="size-2 shrink-0 rounded-full bg-[#DC4C73]" />
                <span className="whitespace-nowrap">Girls · {girlsPg.area}</span>
              </Link>

              <Link
                href="/boys-pg"
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-white/90 bg-white/88 px-3 text-xs font-semibold text-[#0E1418] shadow-[0_12px_28px_-14px_rgba(24,78,132,0.3)] backdrop-blur-md transition hover:bg-white sm:h-12 sm:flex-none sm:gap-2 sm:px-5 sm:text-sm"
              >
                <span className="size-2 shrink-0 rounded-full bg-[#1F6FD6]" />
                <span className="whitespace-nowrap">Boys · {boysPg.area}</span>
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Peeking White Glass Dashboard Strip */}
        <motion.div
          style={{ y: dockY, opacity: dockOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-[62px] z-30 mx-auto max-w-4xl px-3 sm:bottom-[72px] sm:px-4"
        >
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-white/90 bg-white/84 p-2 shadow-[0_24px_60px_-24px_rgba(24,78,132,0.35)] backdrop-blur-xl sm:grid-cols-4 sm:gap-3 sm:rounded-3xl sm:p-3">
            {[
              { icon: Utensils, label: "Khana", value: "3 Meals / Day", color: "#EE5428" },
              { icon: Wifi, label: "High-Speed", value: "Wi-Fi Ready", color: "#1F6FD6" },
              { icon: Sparkles, label: "Housekeeping", value: "Daily Maid", color: "#DC4C73" },
              { icon: Clock, label: "Support", value: "24/7 Available", color: "#169C5E" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-2 rounded-xl border border-[#DCEBF7] bg-white/95 px-2.5 py-2 sm:gap-2.5 sm:rounded-2xl sm:px-3 sm:py-2.5"
              >
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-lg text-white sm:size-8 sm:rounded-xl"
                  style={{ backgroundColor: stat.color }}
                >
                  <stat.icon className="size-3.5 sm:size-4" />
                </span>
                <div className="min-w-0 text-left">
                  <p className="truncate text-[9px] font-medium uppercase tracking-[0.08em] text-[#526373] sm:text-[10px] sm:tracking-[0.1em]">
                    {stat.label}
                  </p>
                  <p className="truncate text-[11px] font-bold text-[#0E1418] sm:text-xs">
                    {stat.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* === LAYER 5: BEAT 3 — INSIDE PG HUB FLOATING WHITE GLASS CARDS === */}
        <motion.div
          style={{
            opacity: insideCardsOpacity,
            y: insideCardsY,
            pointerEvents: insideCardsPointer,
          }}
          className="absolute inset-0 z-30 mx-auto flex w-full max-w-6xl min-w-0 flex-col justify-center gap-3.5 px-4 pt-24 pb-12 sm:gap-6 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto w-full max-w-xl text-center">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/90 bg-white/92 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#EE5428] shadow-sm sm:px-4 sm:text-[11px] sm:tracking-[0.16em]">
              <span className="size-1.5 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
              <span className="truncate">Welcome Inside {siteConfig.brandName}</span>
            </span>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(14,20,24,0.45)] sm:mt-3 sm:text-4xl lg:text-5xl">
              Step into{" "}
              <span className="font-display italic font-normal text-[1.15em]">
                everyday comfort.
              </span>
            </h2>
          </div>

          {/* Two clickable PG Glass Cards side-by-side on tablet+ */}
          <div className="mx-auto grid w-full min-w-0 max-w-4xl grid-cols-1 gap-3 md:grid-cols-2 sm:gap-4">
            {[girlsPg, boysPg].map((pg) => (
              <div
                key={pg.id}
                className="min-w-0 w-full overflow-hidden rounded-2xl border border-white/90 bg-white/92 p-4 shadow-[0_28px_70px_-28px_rgba(14,20,24,0.42)] backdrop-blur-xl sm:rounded-3xl sm:p-5"
              >
                <div className="flex min-w-0 items-start justify-between gap-2.5 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white"
                      style={{ backgroundColor: pg.accentHex }}
                    >
                      {pg.audience}
                    </span>
                    <h3 className="mt-1.5 truncate text-xl font-bold tracking-tight text-[#0E1418] sm:mt-2 sm:text-2xl">
                      {pg.name}{" "}
                      <span className="font-display italic font-normal text-[1.1em] text-[#526373]">
                        · {pg.area}
                      </span>
                    </h3>
                  </div>
                  <Link
                    href={pg.path}
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-white transition hover:scale-105 sm:size-10"
                    style={{ backgroundColor: pg.accentHex }}
                    aria-label={`Open ${pg.shortName}`}
                  >
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>

                <a
                  href={pg.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 flex w-full min-w-0 items-center gap-2 overflow-hidden rounded-xl border border-[#D9E8F5] bg-[#F5FAFE] px-3 py-2 text-[11px] font-medium text-[#0E1418] transition hover:border-[#EE5428] hover:bg-white sm:mt-3 sm:rounded-2xl sm:px-3.5 sm:py-2.5 sm:text-xs"
                >
                  <MapPin
                    className="size-3.5 shrink-0"
                    style={{ color: pg.accentHex }}
                  />
                  <span className="min-w-0 flex-1 truncate">{pg.addressLine}</span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-[#526373]" />
                </a>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <a
              href="#our-pgs"
              className="group inline-flex h-10 items-center gap-2 rounded-full bg-[#0E1418] pl-5 pr-1.5 text-xs font-semibold text-white shadow-xl transition hover:bg-[#1E2A33] sm:h-11 sm:gap-2.5 sm:pl-6 sm:text-sm"
            >
              <span>See Photos, Menu &amp; Rooms</span>
              <span className="flex size-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5 sm:size-8">
                <ChevronRight className="size-4" />
              </span>
            </a>
          </div>
        </motion.div>

        {/* Centered Bottom Scroll Cue */}
        <motion.div
          style={{ opacity: scrollCueOpacity, pointerEvents: scrollCuePointer }}
          className="absolute inset-x-0 bottom-3.5 z-40 flex justify-center px-4 sm:bottom-5"
        >
          <a
            href="#our-pgs"
            className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/92 px-4 py-2 text-[11px] font-semibold text-[#0E1418] shadow-[0_14px_32px_-14px_rgba(24,78,132,0.34)] backdrop-blur-md transition hover:bg-white sm:px-5 sm:py-2.5 sm:text-xs"
          >
            <span>Scroll to enter PG</span>
            <ArrowDown className="size-3.5 text-[#EE5428] animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
