"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Clock,
  Sparkles,
  Utensils,
  Wifi,
} from "lucide-react";
import { useDelhiClock } from "@/hooks/use-delhi-clock";
import { usePgData } from "@/components/providers/pg-data-provider";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EDITORIAL_EASE, SectionReveal } from "@/components/motion/motion-primitives";
import { cn } from "@/lib/utils";

function LiveDelhiClock() {
  const { timeStr, isDaytime } = useDelhiClock();

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] px-4 py-3">
      <div>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1F6FD6]">
          Live Delhi Time
        </span>
        <span className="font-mono text-lg font-semibold tracking-tight text-[#0E1418]">
          {timeStr}
        </span>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-[#169C5E] border border-emerald-200/70">
        <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
        {isDaytime ? "Open · Day" : "Open · Night"}
      </span>
    </div>
  );
}

export function CoreBenefits() {
  const { mealHighlights, weeklyMenu } = usePgData();
  const [activeMeal, setActiveMeal] = useState<string>("breakfast");
  const [showWeekly, setShowWeekly] = useState(false);

  return (
    <section
      id="khana"
      className="relative overflow-hidden py-20 sm:py-28 border-y border-[#D9E8F5]"
    >
      {/* Airy sky & clouds backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/sky-clouds-hero.jpg"
          alt="Soft blue sky with clouds background"
          fill
          sizes="100vw"
          className="object-cover object-bottom opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#EAF4FD]/92 via-[#D8ECFC]/72 to-[#F5FAFE]/95" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge variant="default">
              <span className="size-1.5 rounded-full bg-[#EE5428]" />
              Both PGs Included
            </Badge>
            <h2 className="mt-4 text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-[#0E1418] sm:text-5xl">
              Four things that make{" "}
              <span className="font-display italic font-normal text-[1.12em] text-[#1F6FD6]">
                a PG feel like home.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3D5062]">
            Fresh <em>ghar jaisa khana</em>, fast Wi-Fi, daily maid housekeeping
            and round-the-clock care — built into both Rohini &amp; Rani Bagh
            homes.
          </p>
        </SectionReveal>

        {/* Bright Cloud-White Glass Bento Dashboard Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* LARGE CARD 1: KHANA (7 cols) */}
          <SectionReveal className="min-w-0 lg:col-span-7">
            <div className="h-full min-w-0 overflow-hidden rounded-[2rem] border border-white/90 bg-white/92 p-5 shadow-[0_24px_64px_-28px_rgba(24,78,132,0.28)] backdrop-blur-xl sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#EE5428]">
                    <Utensils className="size-4" />
                    Ghar Jaisa Khana · Live Kitchen
                  </span>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0E1418] leading-tight sm:text-3xl">
                    Just like{" "}
                    <span className="font-display italic font-normal text-[1.14em] text-[#EE5428]">
                      maa ke haath
                    </span>{" "}
                    ka swaad.
                  </h3>
                </div>
                <span className="rounded-full border border-[#D9E8F5] bg-[#F5FAFE] px-3 py-1 text-[11px] font-semibold text-[#0E1418]">
                  3 fresh meals daily
                </span>
              </div>

              <Tabs
                value={activeMeal}
                onValueChange={setActiveMeal}
                className="mt-6"
              >
                <TabsList className="w-full sm:w-auto">
                  {mealHighlights.map((m) => (
                    <TabsTrigger
                      key={m.id}
                      value={m.id}
                      className="flex-1 px-2.5 text-xs data-[state=active]:bg-[#EE5428] data-[state=active]:text-white sm:flex-none sm:px-4 sm:text-sm"
                    >
                      {m.title}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {mealHighlights.map((meal) => (
                  <TabsContent key={meal.id} value={meal.id} className="mt-5">
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="grid gap-5 sm:grid-cols-12 items-center"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D9E8F5] sm:col-span-6">
                        <Image
                          src={meal.image}
                          alt={meal.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 380px"
                          className="object-cover transition duration-500 hover:scale-105"
                        />
                        <span className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1 font-mono text-[11px] font-semibold text-[#0E1418] shadow-sm backdrop-blur-md">
                          {meal.time}
                        </span>
                      </div>
                      <div className="sm:col-span-6 space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6FD6]">
                          {meal.subtitle}
                        </p>
                        <p className="text-sm leading-relaxed text-[#526373]">
                          {meal.description}
                        </p>
                        <ul className="grid grid-cols-1 gap-1.5 pt-1">
                          {meal.sampleItems.map((dish) => (
                            <li
                              key={dish}
                              className="flex items-center gap-2 text-xs font-semibold text-[#0E1418]"
                            >
                              <span className="flex size-4 items-center justify-center rounded-full bg-[#FFF0EB] text-[#EE5428]">
                                <Check className="size-2.5" />
                              </span>
                              {dish}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </TabsContent>
                ))}
              </Tabs>

              {/* Expandable weekly rotating menu */}
              <div className="mt-6 border-t border-[#E6F0F8] pt-4">
                <button
                  type="button"
                  onClick={() => setShowWeekly((v) => !v)}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0E1418] transition hover:bg-[#EAF4FC] cursor-pointer"
                >
                  <span>Sample 7-Day Rotating Menu</span>
                  <ChevronDown
                    className={cn(
                      "size-4 transition-transform duration-300",
                      showWeekly && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {showWeekly && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 overflow-x-auto rounded-2xl border border-[#D9E8F5] bg-white">
                        <table className="w-full min-w-[460px] text-left text-xs">
                          <thead className="bg-[#EAF4FC] text-[#1B5EA8] uppercase tracking-[0.12em]">
                            <tr>
                              <th className="px-3 py-2.5">Day</th>
                              <th className="px-3 py-2.5">Breakfast</th>
                              <th className="px-3 py-2.5">Lunch</th>
                              <th className="px-3 py-2.5">Dinner</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EDF4FA] text-[#354655]">
                            {weeklyMenu.map((row) => (
                              <tr key={row.day} className="hover:bg-[#F5FAFE]">
                                <td className="px-3 py-2 font-mono font-semibold text-[#0E1418]">
                                  {row.day}
                                </td>
                                <td className="px-3 py-2">{row.breakfast}</td>
                                <td className="px-3 py-2">{row.lunch}</td>
                                <td className="px-3 py-2">{row.dinner}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="mt-2 text-[11px] text-[#526373]">
                        Illustrative menu rotation — exact weekly dishes may vary
                        seasonally.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </SectionReveal>

          {/* RIGHT STACK (5 cols): Wi-Fi, Maid, 24/7 */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            {/* Wi-Fi Card */}
            <SectionReveal delay={0.08}>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-white/92 p-6 sm:p-7 shadow-[0_20px_54px_-26px_rgba(24,78,132,0.24)] backdrop-blur-xl">
                <div className="flex items-start justify-between gap-4">
                  <div className="max-w-xs">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6FD6]">
                      <Wifi className="size-3.5" />
                      High-Speed Wi-Fi
                    </span>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0E1418]">
                      Zero buffer for work &amp; exams.
                    </h3>
                    <p className="mt-2 text-sm text-[#526373] leading-relaxed">
                      Stable, floor-wide wireless coverage so video calls,
                      lectures and evening downtime never drop.
                    </p>
                  </div>
                  <div className="relative flex size-12 shrink-0 items-center justify-center sm:size-16">
                    <span className="animate-wifi-pulse absolute inset-0 rounded-full border-2 border-[#5CA5E8]/60" />
                    <span
                      className="animate-wifi-pulse absolute inset-0 rounded-full border-2 border-[#5CA5E8]/45"
                      style={{ animationDelay: "1.1s" }}
                    />
                    <span className="relative flex size-11 items-center justify-center rounded-2xl bg-[#E8F2FD] text-[#1F6FD6]">
                      <Wifi className="size-5" />
                    </span>
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Daily Maid Service Card */}
            <SectionReveal delay={0.14}>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-white/92 p-6 sm:p-7 shadow-[0_20px_54px_-26px_rgba(24,78,132,0.24)] backdrop-blur-xl">
                <div
                  aria-hidden="true"
                  className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#E6F3FC]/65 to-transparent"
                />
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#DC4C73]">
                  <Sparkles className="size-3.5" />
                  Dedicated Maid Care
                </span>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0E1418]">
                  Spotless floors &amp; washrooms daily.
                </h3>
                <p className="mt-2 text-sm text-[#526373] leading-relaxed">
                  Daily sweeping, mopping and washroom sanitation by trusted
                  housekeeping staff — so you never lose weekends to chores.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Daily Floor Cleaning",
                    "Washroom Sanitation",
                    "Laundry Machine",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#D9E8F5] bg-[#F5FAFE] px-3 py-1 text-[11px] font-semibold text-[#0E1418]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </SectionReveal>

            {/* 24/7 Availability Card */}
            <SectionReveal delay={0.2}>
              <div className="rounded-[2rem] border border-white/90 bg-white/92 p-6 sm:p-7 shadow-[0_20px_54px_-26px_rgba(24,78,132,0.24)] backdrop-blur-xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#169C5E]">
                  <Clock className="size-3.5" />
                  24 Hours / 7 Days
                </span>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0E1418]">
                  Always available when you need us.
                </h3>
                <p className="mt-2 text-sm text-[#526373] leading-relaxed">
                  Round-the-clock water, CCTV monitoring, responsive resident
                  support and open enquiries across both properties.
                </p>
                <LiveDelhiClock />
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
