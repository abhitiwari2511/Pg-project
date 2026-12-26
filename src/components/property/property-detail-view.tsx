"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Utensils,
  Wifi,
} from "lucide-react";
import type { PgId } from "@/types/pg";
import { buildPhoneHref, buildWhatsAppHref, formatInr } from "@/lib/format";
import { useCopyAddress } from "@/hooks/use-copy-address";
import { AddressLinkCard } from "@/components/shared/address-link-card";
import { NearbyPlacesGrid } from "@/components/shared/nearby-places-grid";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AmenitiesGrid } from "@/components/sections/amenities-grid";
import { GalleryLightbox } from "@/components/property/gallery-lightbox";
import { SplitSkyHero } from "@/components/hero/split-sky-hero";
import { SectionReveal } from "@/components/motion/motion-primitives";
import { applyBrandName, usePgData } from "@/components/providers/pg-data-provider";

export function PropertyDetailView({ propertyId }: { propertyId: PgId }) {
  const { properties, siteConfig } = usePgData();
  const { copiedId, copyAddress } = useCopyAddress();
  const property =
    properties.find((p) => p.id === propertyId) ?? properties[0];
  const otherPg = properties.find((p) => p.id !== property.id) ?? properties[1];

  const isGirls = property.id === "girls-rohini";
  const tintGradient = isGirls
    ? "linear-gradient(125deg, rgba(253,236,241,0.78) 0%, rgba(168,214,248,0.52) 48%, rgba(245,250,254,0.96) 100%)"
    : "linear-gradient(125deg, rgba(224,240,255,0.82) 0%, rgba(132,192,242,0.48) 48%, rgba(245,250,254,0.96) 100%)";

  const waHref = (msg: string) =>
    buildWhatsAppHref(
      siteConfig.whatsapp,
      applyBrandName(msg, siteConfig.brandName),
    );

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#F5FAFE]">
      {/* Asymmetric Split Sky Parallax Hero (distinct from homepage & no Back button) */}
      <SplitSkyHero
        accentHex={property.accentHex}
        tintGradient={tintGradient}
        backgroundImage="/images/sky-clouds-hero.jpg"
        backgroundAlt={`${property.shortName} sky backdrop`}
        badge={
          <>
            <span
              className="rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm"
              style={{ backgroundColor: property.accentHex }}
            >
              {property.audience}
            </span>
            <Badge variant="dark">{property.availabilityBadge}</Badge>
            <Badge variant="dark">24/7 Available</Badge>
          </>
        }
        titleTop={property.name}
        titleAccent={`${property.area}, ${property.city}.`}
        description={property.introduction}
        chips={[
          { icon: Utensils, label: "Ghar Jaisa Khana" },
          { icon: Wifi, label: "High-Speed Wi-Fi" },
          { icon: Sparkles, label: "Daily Maid" },
          { icon: Clock, label: "24/7 Support" },
        ]}
        rightContent={
          <div className="overflow-hidden rounded-[2rem] border border-white/90 bg-white/92 shadow-[0_28px_72px_-28px_rgba(24,78,132,0.34)] backdrop-blur-xl">
            {/* Subtle photo peek unique to each PG */}
            {property.gallery[0] && (
              <div className="relative aspect-[16/8] w-full overflow-hidden">
                <Image
                  src={property.gallery[0].src}
                  alt={property.gallery[0].alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1418]/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0E1418] backdrop-blur-md">
                  {property.gallery.length} Photos · {property.rooms.length} Room
                  Types
                </span>
              </div>
            )}

            <div className="p-6">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526373]">
                Clickable Residence Address
              </span>
              <AddressLinkCard
                href={property.mapsUrl}
                address={property.addressLine}
                subtitle="Tap to open directions on Google Maps"
                accentHex={property.accentHex}
                className="mt-2.5 p-4"
              />

              <div className="mt-3 flex gap-2">
                <Button asChild size="sm" variant="outline" className="flex-1">
                  <a href={property.mapsUrl} target="_blank" rel="noreferrer">
                    Open Maps
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    void copyAddress(
                      property.id,
                      property.addressLine,
                      property.shortName,
                    )
                  }
                  className="flex-1"
                >
                  {copiedId === property.id ? (
                    <Check className="size-3.5 text-[#169C5E]" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                  {copiedId === property.id ? "Copied" : "Copy Address"}
                </Button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E6F0F8] pt-4">
                <Button asChild variant="default" size="sm">
                  <a href={buildPhoneHref(siteConfig.phone)}>
                    <Phone className="size-3.5" />
                    Call Now
                  </a>
                </Button>
                <Button asChild variant="whatsapp" size="sm">
                  <a
                    href={waHref(property.whatsappMessage)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="size-3.5" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        }
      />

      {/* Gallery */}
      <section id="property-gallery" className="overflow-x-clip py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge variant={isGirls ? "girls" : "boys"}>Photo Gallery</Badge>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0E1418] sm:text-4xl">
                Inside {property.name},{" "}
                <span
                  className="font-display italic font-normal text-[1.15em]"
                  style={{ color: property.accentHex }}
                >
                  {property.area}.
                </span>
              </h2>
            </div>
            <p className="text-xs text-[#526373]">
              Tap any photograph to open fullscreen gallery view.
            </p>
          </SectionReveal>

          <GalleryLightbox
            photos={property.gallery}
            accentHex={property.accentHex}
            pgTitle={property.shortName}
          />
        </div>
      </section>

      {/* Rooms & Pricing */}
      <section className="overflow-x-clip py-16 sm:py-24 bg-sky-wash border-y border-[#D9E8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Badge variant="brass">Rooms &amp; Tariff</Badge>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0E1418] sm:text-5xl">
                Choose the space that{" "}
                <span className="font-display italic font-normal text-[1.12em] text-[#EE5428]">
                  fits your routine.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#526373]">
              Includes homely meals, high-speed Wi-Fi and daily maid care. Call
              or WhatsApp to confirm current bed availability.
            </p>
          </SectionReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {property.rooms.map((room, i) => (
              <SectionReveal key={`${room.id}-${i}`} delay={i * 0.08}>
                <div
                  className="flex h-full flex-col justify-between rounded-[2rem] border bg-white p-6 sm:p-7 shadow-[0_20px_50px_-28px_rgba(24,78,132,0.2)] transition hover:-translate-y-1 hover:shadow-lg"
                  style={{
                    borderColor: room.badge ? property.accentHex : "#D9E8F5",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#526373]">
                        {room.occupancy}
                      </span>
                      {room.badge && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white"
                          style={{ backgroundColor: property.accentHex }}
                        >
                          {room.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-2xl font-bold text-[#0E1418]">
                      {room.name}
                    </h3>
                    <p className="mt-3 text-4xl font-bold tracking-tight text-[#0E1418]">
                      {formatInr(room.monthlyRent)}
                      <span className="ml-1 text-sm font-normal text-[#526373]">
                        /mo*
                      </span>
                    </p>
                    <p className="mt-1 text-[11px] text-[#526373]">
                      {room.depositNote}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#E6F0F8] pt-5">
                      {room.highlights.map((h, idx) => (
                        <li
                          key={`${h}-${idx}`}
                          className="flex items-center gap-2 text-sm text-[#354655]"
                        >
                          <span
                            className="flex size-5 shrink-0 items-center justify-center rounded-full text-white"
                            style={{ backgroundColor: property.accentHex }}
                          >
                            <Check className="size-3" />
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    asChild
                    className="mt-7 w-full"
                    variant={isGirls ? "girls" : "boys"}
                  >
                    <a
                      href={waHref(
                        `Hi ${siteConfig.brandName}! I am interested in ${room.name} at ${property.shortName}. Please share availability and exact rent.`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle className="size-4" />
                      Ask for {room.name}
                    </a>
                  </Button>
                </div>
              </SectionReveal>
            ))}
          </div>

          <div className="mt-12 rounded-[2rem] bg-[#0E1418] p-6 sm:p-8 text-white shadow-xl">
            <h3 className="text-2xl font-bold tracking-tight">
              Life at {property.name} ·{" "}
              <span className="font-display italic font-normal text-[1.15em] text-[#96CCF5]">
                Key Highlights
              </span>
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {property.houseRules.map((rule, idx) => (
                <div
                  key={`${rule}-${idx}`}
                  className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white/90"
                >
                  <Check className="size-4 shrink-0 text-[#96CCF5]" />
                  <span>{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AmenitiesGrid
        title={`Facilities at ${property.name}.`}
        subtitle="Homely food, fast Wi-Fi, daily maid service and 24/7 everyday essentials included."
      />

      {/* Map + Nearby + Cross-link */}
      <section className="overflow-x-clip py-16 sm:py-24 bg-white border-t border-[#D9E8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 space-y-5">
              <Badge variant={isGirls ? "girls" : "boys"}>
                Around {property.area}
              </Badge>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0E1418] sm:text-4xl">
                Everything you need,{" "}
                <span className="font-display italic font-normal text-[1.12em] text-[#1F6FD6]">
                  close to home.
                </span>
              </h2>
              <NearbyPlacesGrid places={property.nearby} showDistance />
            </div>

            <div className="lg:col-span-7 relative min-h-[280px] overflow-hidden rounded-[2rem] border border-[#D9E8F5] bg-[#EAF4FC] sm:min-h-[340px]">
              <iframe
                title={`${property.shortName} Google Map`}
                src={property.mapsEmbedUrl}
                loading="lazy"
                className="h-full min-h-[280px] w-full border-0 sm:min-h-[340px]"
              />
              <a
                href={property.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#0E1418] px-4 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-[#EE5428]"
              >
                <MapPin className="size-3.5" />
                Open Google Maps
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-5 rounded-[2rem] border border-[#D9E8F5] bg-[#F5FAFE] p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526373]">
                Looking for our other residence?
              </p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#0E1418]">
                Also explore {otherPg.name} in{" "}
                <span
                  className="font-display italic font-normal text-[1.15em]"
                  style={{ color: otherPg.accentHex }}
                >
                  {otherPg.area}.
                </span>
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                variant={otherPg.id === "girls-rohini" ? "girls" : "boys"}
              >
                <Link href={otherPg.path}>
                  View {otherPg.shortName}
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href={buildPhoneHref(siteConfig.phone)}>
                  <Phone className="size-4" />
                  {siteConfig.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
