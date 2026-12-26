"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowLeft } from "lucide-react";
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

export function ParallaxEntranceHero({
  eyebrow,
  titleSans,
  titleItalic,
  subtitle,
  accentHex,
  revealImage,
  revealImageAlt,
  revealLabel,
  revealHref,
  scrollCueLabel,
  children,
}: {
  eyebrow: string;
  titleSans: string;
  titleItalic: string;
  subtitle: string;
  accentHex: string;
  revealImage: string;
  revealImageAlt: string;
  revealLabel: string;
  revealHref: string;
  scrollCueLabel: string;
  children?: React.ReactNode;
}) {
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

  // Sky parallax drift
  const skyScale = useTransform(p, [0, 0.7, 1], [1.03, 1.15, 1.22]);
  const skyY = useTransform(p, [0, 0.7], ["0%", "-10%"]);
  const skyOpacity = useTransform(p, [0.46, 0.76], [1, 0]);

  // Butterflies glide outward
  const bfLeftX = useTransform(p, [0, 0.45], ["0px", "-120px"]);
  const bfRightX = useTransform(p, [0, 0.45], ["0px", "120px"]);
  const bfY = useTransform(p, [0, 0.45], ["0px", "-110px"]);
  const bfOpacity = useTransform(p, [0, 0.3, 0.48], [1, 0.85, 0]);

  // Opening centered title rises & dissolves as clouds part
  const titleY = useTransform(p, [0, 0.36], [0, -80]);
  const titleScale = useTransform(p, [0, 0.36], [1, 0.94]);
  const titleOpacity = useTransform(p, [0, 0.24, 0.4], [1, 1, 0]);
  const titlePointer = useTransform(titleOpacity, (v) =>
    v > 0.2 ? "auto" : "none",
  );

  // Centered scroll hint fades gently once scrolling begins
  const cueOpacity = useTransform(p, [0, 0.14], [1, 0]);
  const cuePointer = useTransform(cueOpacity, (v) =>
    v > 0.2 ? "auto" : "none",
  );

  // Parting misty cloud curtains
  const leftCloudX = useTransform(p, [0.16, 0.56], ["-8%", "-112%"]);
  const rightCloudX = useTransform(p, [0.16, 0.56], ["8%", "112%"]);
  const curtainOpacity = useTransform(p, [0.06, 0.28, 0.62], [0, 0.96, 0]);

  // Entering residence photo zooms smoothly into focus
  const revealOpacity = useTransform(p, [0.22, 0.48, 1], [0, 1, 1]);
  const revealY = useTransform(p, [0.22, 0.55], ["18%", "0%"]);
  const revealScale = useTransform(p, [0.22, 0.72, 1], [1.22, 1.04, 1]);

  // Content overlay settles inside the revealed space
  const cardOpacity = useTransform(p, [0.56, 0.76, 1], [0, 1, 1]);
  const cardY = useTransform(p, [0.56, 0.78], [32, 0]);
  const cardPointer = useTransform(cardOpacity, (v) =>
    v > 0.2 ? "auto" : "none",
  );

  return (
    <section ref={containerRef} className="relative h-[225vh] w-full bg-[#5CA5E8]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-sky-canvas">
        {/* Sky & Clouds Layer */}
        <motion.div
          style={{ scale: skyScale, y: skyY, opacity: skyOpacity }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/sky-clouds-hero.jpg"
            alt="Bright blue sky with fluffy white clouds"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#69AEEA]/24 via-transparent to-white/30" />
        </motion.div>

        {/* Ambient drifting cloud wisps */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-[50vw] rounded-full bg-white/60 blur-3xl animate-cloud-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-12 h-56 w-[48vw] rounded-full bg-white/55 blur-3xl animate-cloud-reverse"
        />

        {/* Delicate floating butterflies */}
        <motion.div
          style={{ opacity: bfOpacity }}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          <motion.div
            style={{ x: bfLeftX, y: bfY }}
            className="absolute left-[14%] bottom-[24%] hidden sm:block"
          >
            <div className="animate-butterfly-glide">
              <Butterfly size={40} />
            </div>
          </motion.div>
          <motion.div
            style={{ x: bfRightX, y: bfY }}
            className="absolute right-[16%] top-[44%]"
          >
            <div
              className="animate-butterfly-glide"
              style={{ animationDelay: "1.2s" }}
            >
              <Butterfly size={38} flip />
            </div>
          </motion.div>
        </motion.div>

        {/* Entering Destination Image */}
        <motion.div
          style={{ opacity: revealOpacity, y: revealY, scale: revealScale }}
          className="absolute inset-0 z-20 overflow-hidden will-change-transform"
        >
          <Image
            src={revealImage}
            alt={revealImageAlt}
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E1418]/28 via-[#0E1418]/18 to-[#0E1418]/52" />
        </motion.div>

        {/* Parting Cloud Curtains */}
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

        {/* Beat 0: Opening Sky Title */}
        <motion.div
          style={{
            opacity: titleOpacity,
            y: titleY,
            scale: titleScale,
            pointerEvents: titlePointer,
          }}
          className="relative z-30 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-4 pb-12 pt-16 text-center"
        >
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/88 px-3.5 py-1.5 text-xs font-semibold text-[#0E1418] shadow-sm backdrop-blur-md transition hover:bg-white"
          >
            <ArrowLeft className="size-3.5" />
            Back to PG Hub
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/95 px-4 py-1.5 shadow-[0_12px_28px_-14px_rgba(24,78,132,0.34)]">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: accentHex }}
            />
            <span className="text-xs font-semibold tracking-tight text-[#0E1418]">
              {eyebrow}
            </span>
          </div>

          <h1 className="mt-5 text-[clamp(2.9rem,6.8vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#0E1418] drop-shadow-[0_2px_24px_rgba(255,255,255,0.6)]">
            <RevealLine delay={0.05}>{titleSans}</RevealLine>
            <RevealLine delay={0.14}>
              <span
                className="font-display italic font-normal text-[1.12em]"
                style={{ color: accentHex }}
              >
                {titleItalic}
              </span>
            </RevealLine>
          </h1>

          <p className="mt-4 max-w-lg text-[15px] font-medium leading-relaxed text-[#1A2B3A] sm:text-base drop-shadow-[0_1px_12px_rgba(255,255,255,0.75)]">
            {subtitle}
          </p>
        </motion.div>

        {/* Centered Bottom Scroll Cue */}
        <motion.div
          style={{ opacity: cueOpacity, pointerEvents: cuePointer }}
          className="absolute inset-x-0 bottom-7 z-40 flex justify-center px-4"
        >
          <a
            href={revealHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/92 px-5 py-2.5 text-xs font-semibold text-[#0E1418] shadow-[0_16px_34px_-14px_rgba(24,78,132,0.35)] backdrop-blur-md transition hover:bg-white"
          >
            <span>{scrollCueLabel}</span>
            <ArrowDown
              className="size-3.5 animate-bounce"
              style={{ color: accentHex }}
            />
          </a>
        </motion.div>

        {/* Beat 1: Revealed Inside Panel */}
        <motion.div
          style={{
            opacity: cardOpacity,
            y: cardY,
            pointerEvents: cardPointer,
          }}
          className="absolute inset-0 z-30 mx-auto flex max-w-5xl flex-col items-center justify-center px-4 pt-20 pb-10 sm:px-6"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/92 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0E1418] shadow-sm backdrop-blur-md">
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: accentHex }}
            />
            {revealLabel}
          </div>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
