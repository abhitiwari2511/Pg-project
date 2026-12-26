"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Clock,
  Sparkles,
  Utensils,
  Wifi,
} from "lucide-react";
import { formatInr } from "@/lib/format";
import { AddressLinkCard } from "@/components/shared/address-link-card";
import { usePgData } from "@/components/providers/pg-data-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionReveal, TiltCard3D } from "@/components/motion/motion-primitives";

export function PropertyShowcase() {
  const { properties } = usePgData();
  return (
    <section
      id="our-pgs"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#F5FAFE]"
    >
      {/* Soft ambient sky-cloud glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 size-[420px] rounded-full bg-[#B9DFFA]/45 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 size-[420px] rounded-full bg-[#FFDCD1]/35 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Badge variant="coral">
              <span className="size-1.5 rounded-full bg-[#EE5428]" />
              Our Two Residences
            </Badge>
            <h2 className="mt-4 text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-[#0E1418] sm:text-5xl">
              Two neighbourhoods.{" "}
              <span className="font-display italic font-normal text-[1.12em] text-[#EE5428]">
                One standard of care.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#526373] sm:text-[15px]">
            Separate dedicated homes for girls in Rohini and boys in Rani Bagh.
            Tap any photo card to explore rooms &amp; galleries — or click the
            address to open Google Maps directly.
          </p>
        </SectionReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {properties.map((pg, idx) => {
            const minRent = Math.min(...pg.rooms.map((r) => r.monthlyRent));
            return (
              <SectionReveal key={pg.id} delay={idx * 0.12} className="min-w-0 w-full">
                <TiltCard3D maxTilt={4}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#D9E8F5] bg-white shadow-[0_24px_64px_-32px_rgba(24,78,132,0.24)] transition-colors hover:border-[#9EC9EB]">
                    <Link
                      href={pg.path}
                      className="relative block aspect-[16/10] w-full overflow-hidden"
                      aria-label={`Explore ${pg.name} in ${pg.area}`}
                    >
                      <Image
                        src={pg.gallery[0].src}
                        alt={pg.gallery[0].alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0E1418]/72 via-[#0E1418]/10 to-transparent" />

                      <div className="absolute left-5 top-5 flex items-center gap-2">
                        <span
                          className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm"
                          style={{ backgroundColor: pg.accentHex }}
                        >
                          {pg.audience}
                        </span>
                        <span className="rounded-full border border-white/40 bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#0E1418] backdrop-blur-md">
                          {pg.availabilityBadge}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white sm:bottom-5 sm:left-5 sm:right-5">
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/85 sm:text-[11px] sm:tracking-[0.18em]">
                            0{idx + 1} · {pg.area}, Delhi
                          </p>
                          <h3 className="mt-0.5 text-2xl font-bold tracking-tight sm:mt-1 sm:text-3xl lg:text-4xl">
                            {pg.name}
                          </h3>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-white/80 sm:text-[10px] sm:tracking-[0.14em]">
                            Starting from*
                          </p>
                          <p className="text-lg font-bold tracking-tight sm:text-2xl">
                            {formatInr(minRent)}
                            <span className="text-xs font-normal text-white/80">
                              /mo
                            </span>
                          </p>
                        </div>
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <AddressLinkCard
                        href={pg.mapsUrl}
                        address={pg.addressLine}
                        subtitle="Tap to open location on Google Maps"
                        accentHex={pg.accentHex}
                      />

                      <p className="mt-5 text-sm leading-relaxed text-[#526373]">
                        {pg.shortDescription}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {[
                          { icon: Utensils, label: "Khana" },
                          { icon: Wifi, label: "Wi-Fi" },
                          { icon: Sparkles, label: "Daily Maid" },
                          { icon: Clock, label: "24/7 Care" },
                        ].map((item) => (
                          <span
                            key={item.label}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#D9E8F5] bg-[#F5FAFE] px-3 py-1 text-xs font-medium text-[#0E1418]"
                          >
                            <item.icon
                              className="size-3.5"
                              style={{ color: pg.accentHex }}
                            />
                            {item.label}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {pg.gallery.slice(1, 5).map((photo) => (
                          <Link
                            key={photo.id}
                            href={pg.path}
                            className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#D9E8F5]"
                            aria-label={`View ${photo.label}`}
                          >
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes="160px"
                              className="object-cover transition duration-500 hover:scale-110"
                            />
                          </Link>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6F0F8] pt-4">
                        <span className="text-xs text-[#526373]">
                          {pg.gallery.length} photos · {pg.rooms.length} room
                          options
                        </span>
                        <Button
                          asChild
                          variant={pg.id === "girls-rohini" ? "girls" : "boys"}
                        >
                          <Link href={pg.path}>
                            Explore {pg.name}
                            <ArrowUpRight className="size-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </article>
                </TiltCard3D>
              </SectionReveal>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-[#526373]">
          *Starting tariffs are indicative demo estimates — call or WhatsApp to
          confirm current rent &amp; exact lane location.
        </p>
      </div>
    </section>
  );
}
