"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildPhoneHref, buildWhatsAppHref } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VisitScheduler } from "@/components/contact/visit-scheduler";
import { SplitSkyHero } from "@/components/hero/split-sky-hero";
import { usePgData } from "@/components/providers/pg-data-provider";

export function ContactPageView() {
  const { siteConfig, properties } = usePgData();
  const waHref = buildWhatsAppHref(
    siteConfig.whatsapp,
    `Hi ${siteConfig.brandName}! I would like details about your PGs in Rohini and Rani Bagh.`,
  );

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#F5FAFE]">
      <SplitSkyHero
        accentHex="#EE5428"
        tintGradient="linear-gradient(125deg, rgba(255,241,235,0.82) 0%, rgba(162,211,247,0.48) 52%, rgba(245,250,254,0.96) 100%)"
        backgroundImage="/images/sky-clouds-hero.jpg"
        backgroundAlt="Bright sunlit sky with soft clouds"
        badge={
          <Badge variant="dark">
            <Clock className="size-3.5 text-[#EE5428]" />
            {siteConfig.availability}
          </Badge>
        }
        titleTop="Let's talk about"
        titleAccent="your next home."
        description="Reach out anytime about our Girls PG in Rohini or Boys PG in Rani Bagh — room availability, exact street pin, khana menu or booking a quick visit."
        rightContent={
          <div className="space-y-4">
            <a
              href={buildPhoneHref(siteConfig.phone)}
              className="group flex items-center gap-4 rounded-[1.75rem] border border-white/90 bg-white/92 p-5 shadow-[0_24px_60px_-28px_rgba(24,78,132,0.32)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#0E1418] text-white">
                <Phone className="size-5" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526373]">
                  Call Direct · 24/7
                </p>
                <p className="text-xl font-bold text-[#0E1418] truncate">
                  {siteConfig.phoneDisplay}
                </p>
              </div>
              <ArrowUpRight className="size-5 shrink-0 text-[#526373] transition group-hover:text-[#EE5428]" />
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-[1.75rem] border border-emerald-200/90 bg-[#F2FBF6]/95 p-5 shadow-[0_24px_60px_-28px_rgba(22,156,94,0.28)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#169C5E] text-white">
                <MessageCircle className="size-5" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#169C5E]">
                  WhatsApp Enquiry
                </p>
                <p className="text-xl font-bold text-[#0E1418] truncate">
                  {siteConfig.whatsappDisplay}
                </p>
              </div>
              <ArrowUpRight className="size-5 shrink-0 text-[#169C5E]" />
            </a>
          </div>
        }
      />

      <section id="contact-details" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#526373]">
                Clickable Residence Locations
              </h2>
              {properties.map((pg) => (
                <div
                  key={pg.id}
                  className="rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-3.5 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white"
                      style={{ backgroundColor: pg.accentHex }}
                    >
                      {pg.name} · {pg.area}
                    </span>
                    <Link
                      href={pg.path}
                      className="text-xs font-semibold text-[#0E1418] hover:text-[#EE5428]"
                    >
                      View photos →
                    </Link>
                  </div>
                  <a
                    href={pg.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start gap-2.5 text-sm font-medium text-[#0E1418] hover:text-[#EE5428] transition"
                  >
                    <MapPin
                      className="mt-0.5 size-4 shrink-0"
                      style={{ color: pg.accentHex }}
                    />
                    <span className="underline decoration-dotted underline-offset-4">
                      {pg.addressLine}
                    </span>
                  </a>
                  <Button asChild size="sm" variant="outline">
                    <a href={pg.mapsUrl} target="_blank" rel="noreferrer">
                      Open Google Maps
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </Button>
                </div>
              ))}
            </div>

            <div className="min-w-0 lg:col-span-7">
              <VisitScheduler />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
