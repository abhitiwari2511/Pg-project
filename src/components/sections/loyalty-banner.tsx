"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { applyBrandName, usePgData } from "@/components/providers/pg-data-provider";
import { Button } from "@/components/ui/button";

export function LoyaltyBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const { siteConfig } = usePgData();
  const perk = siteConfig.loyaltyPerk;

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-16 sm:py-24 bg-[#F5FAFE]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#D9E8F5] bg-[#1F5A92] text-white shadow-[0_32px_80px_-34px_rgba(24,78,132,0.45)] sm:rounded-[2.5rem]">
          <motion.div
            style={{ y: imageY }}
            className="absolute -inset-y-16 inset-x-0"
          >
            <Image
              src={perk.image}
              alt={perk.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E1E2E]/88 via-[#163654]/72 to-transparent" />

          <div className="relative z-10 max-w-2xl p-6 sm:p-12 lg:p-16">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/35 bg-white/18 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md sm:px-3.5 sm:text-[11px] sm:tracking-[0.14em]">
              <Sparkles className="size-3.5 text-[#FFAB8E]" />
              {perk.eyebrow}
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-[1.06] tracking-tight sm:text-5xl">
              {perk.title}
              <br />
              <span className="font-display italic font-normal text-[1.15em] text-[#B8E0FF]">
                {perk.highlight}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/88 sm:text-base">
              {perk.description}
            </p>
            <p className="mt-3 text-xs text-white/65">
              {applyBrandName(perk.disclaimer, siteConfig.brandName)}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="light">
                <Link href="/contact">
                  Ask About Long-Stay Perks
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
