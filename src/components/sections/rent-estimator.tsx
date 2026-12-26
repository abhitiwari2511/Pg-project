"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  MessageCircle,
  Sparkles,
  Utensils,
  Wifi,
} from "lucide-react";
import type { PgId } from "@/types/pg";
import { buildWhatsAppHref, formatInr } from "@/lib/format";
import { usePgData } from "@/components/providers/pg-data-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SectionReveal } from "@/components/motion/motion-primitives";
import { cn } from "@/lib/utils";

export function RentEstimator() {
  const { properties, siteConfig } = usePgData();
  const [pgId, setPgId] = useState<PgId>("girls-rohini");
  const [roomId, setRoomId] = useState<"triple" | "double" | "single">("double");
  const [includeLunch, setIncludeLunch] = useState(true);
  const [studyDeskAddon, setStudyDeskAddon] = useState(false);

  const selectedPg = useMemo(
    () => properties.find((p) => p.id === pgId) ?? properties[0],
    [properties, pgId],
  );
  const selectedRoom = useMemo(
    () => selectedPg.rooms.find((r) => r.id === roomId) ?? selectedPg.rooms[0],
    [selectedPg, roomId],
  );

  const estimate = useMemo(() => {
    const base = selectedRoom.monthlyRent;
    const lunchAdjust = includeLunch ? 0 : -1000;
    const deskAdjust = studyDeskAddon ? 500 : 0;
    return base + lunchAdjust + deskAdjust;
  }, [selectedRoom, includeLunch, studyDeskAddon]);

  const waMessage = `Hi ${siteConfig.brandName}! I checked the website estimator:\n• Property: ${selectedPg.name} (${selectedPg.area})\n• Room: ${selectedRoom.name}\n• Meals: ${includeLunch ? "All 3 meals (Breakfast + Lunch + Dinner)" : "Breakfast + Dinner"}\n• Extra study setup: ${studyDeskAddon ? "Yes" : "Standard"}\n\nPlease confirm exact availability, rent and visit slot.`;
  const waHref = buildWhatsAppHref(siteConfig.whatsapp, waMessage);

  return (
    <section
      id="rent-finder"
      className="relative overflow-x-clip py-20 sm:py-28 bg-sky-wash border-y border-[#D9E8F5]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-2xl">
          <Badge variant="brass">Dynamic Stay Planner</Badge>
          <h2 className="mt-4 text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-[#0E1418] sm:text-5xl">
            Customize your stay &amp; get an{" "}
            <span className="font-display italic font-normal text-[1.12em] text-[#EE5428]">
              instant quote.
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#526373]">
            Pick your residence, preferred room sharing and meal plan — then
            send the exact summary straight to WhatsApp with one tap.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.1} className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="min-w-0 space-y-6 rounded-[2rem] border border-[#D9E8F5] bg-white p-5 shadow-[0_20px_54px_-28px_rgba(24,78,132,0.2)] sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526373]">
                1 · Choose Residence
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {properties.map((pg) => {
                  const active = pg.id === pgId;
                  return (
                    <button
                      key={pg.id}
                      type="button"
                      onClick={() => setPgId(pg.id)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl border p-4 text-left transition cursor-pointer",
                        active
                          ? "border-[#0E1418] bg-[#0E1418] text-white shadow-md"
                          : "border-[#D9E8F5] bg-[#F5FAFE] text-[#0E1418] hover:border-[#8ABFE8]",
                      )}
                    >
                      <span>
                        <span className="flex items-center gap-2 font-semibold text-sm">
                          <span
                            className="size-2.5 rounded-full"
                            style={{ backgroundColor: pg.accentHex }}
                          />
                          {pg.name}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 block text-xs",
                            active ? "text-white/75" : "text-[#526373]",
                          )}
                        >
                          {pg.area}, Delhi
                        </span>
                      </span>
                      {active && <Check className="size-4 text-[#EE5428]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526373]">
                2 · Room Sharing
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {selectedPg.rooms.map((room) => {
                  const active = room.id === roomId;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setRoomId(room.id)}
                      className={cn(
                        "relative rounded-2xl border p-4 text-left transition cursor-pointer",
                        active
                          ? "border-[#EE5428] bg-[#FFF4F0] ring-1 ring-[#EE5428]"
                          : "border-[#D9E8F5] bg-[#F5FAFE] hover:border-[#8ABFE8]",
                      )}
                    >
                      {room.badge && (
                        <span className="mb-1.5 inline-block rounded-full bg-[#EE5428] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-white">
                          {room.badge}
                        </span>
                      )}
                      <p className="font-bold text-sm text-[#0E1418]">
                        {room.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#526373]">
                        {room.occupancy}
                      </p>
                      <p className="mt-2 font-mono text-xs font-semibold text-[#0E1418]">
                        {formatInr(room.monthlyRent)}/mo
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 border-t border-[#E6F0F8] pt-5">
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] px-4 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-[#0E1418]">
                    Full 3-Meal Plan (with Afternoon Lunch)
                  </p>
                  <p className="text-xs text-[#526373]">
                    Toggle off if you only need breakfast &amp; dinner
                  </p>
                </div>
                <Switch
                  checked={includeLunch}
                  onCheckedChange={setIncludeLunch}
                  aria-label="Include afternoon lunch"
                />
              </div>
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] px-4 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-[#0E1418]">
                    Dedicated Ergonomic Chair &amp; Study Lamp
                  </p>
                  <p className="text-xs text-[#526373]">
                    Optional WFH / exam prep desk upgrade (+₹500/mo demo)
                  </p>
                </div>
                <Switch
                  checked={studyDeskAddon}
                  onCheckedChange={setStudyDeskAddon}
                  aria-label="Include ergonomic study upgrade"
                />
              </div>
            </div>
          </div>

          {/* Live Summary Card (Clean Sky-Obsidian Accent) */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex flex-col justify-between rounded-[2rem] bg-[#0E1418] p-5 text-white shadow-[0_30px_70px_-28px_rgba(14,20,24,0.55)] sm:p-8 lg:sticky lg:top-24">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#96CCF5]">
                    Estimated Monthly Stay
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white"
                    style={{ backgroundColor: selectedPg.accentHex }}
                  >
                    {selectedPg.area}
                  </span>
                </div>

                <motion.p
                  key={estimate}
                  initial={{ opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl"
                >
                  {formatInr(estimate)}
                  <span className="ml-1 text-base font-normal text-white/60">
                    / month*
                  </span>
                </motion.p>

                <p className="mt-2 text-xs text-white/65">
                  {selectedPg.name} ({selectedPg.area}) · {selectedRoom.name}
                </p>

                <div className="mt-6 space-y-2.5 border-y border-white/12 py-5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-white/85">
                      <Utensils className="size-4 text-[#FF8A65]" />
                      {includeLunch
                        ? "Breakfast + Lunch + Dinner"
                        : "Breakfast + Dinner"}
                    </span>
                    <span className="font-mono text-xs text-emerald-300">
                      Included
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-white/85">
                      <Wifi className="size-4 text-[#8BC5F3]" />
                      High-Speed Wi-Fi &amp; RO Water
                    </span>
                    <span className="font-mono text-xs text-emerald-300">
                      Included
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-white/85">
                      <Sparkles className="size-4 text-[#F48FB1]" />
                      Daily Maid &amp; 24/7 Support
                    </span>
                    <span className="font-mono text-xs text-emerald-300">
                      Included
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <Button asChild variant="coral" size="lg" className="w-full px-5 sm:px-7">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="size-4" />
                    <span className="sm:hidden">Confirm Quote on WhatsApp</span>
                    <span className="hidden sm:inline">Confirm This Quote on WhatsApp</span>
                  </a>
                </Button>
                <p className="text-center text-[11px] leading-relaxed text-white/55">
                  *Indicative demo estimate only. Confirm final rent, electricity
                  terms &amp; deposit directly on call/WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
