"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import type { PgId } from "@/types/pg";
import { useCopyAddress } from "@/hooks/use-copy-address";
import { NearbyPlacesGrid } from "@/components/shared/nearby-places-grid";
import { AddressLinkCard } from "@/components/shared/address-link-card";
import { usePgData } from "@/components/providers/pg-data-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EDITORIAL_EASE, SectionReveal } from "@/components/motion/motion-primitives";
import { cn } from "@/lib/utils";

export function LocationsSection() {
  const { properties } = usePgData();
  const [selectedId, setSelectedId] = useState<PgId>("girls-rohini");
  const { copiedId, copyAddress } = useCopyAddress();

  const pg = properties.find((p) => p.id === selectedId) ?? properties[0];

  return (
    <section
      id="locations"
      className="overflow-x-clip py-20 sm:py-28 bg-white border-t border-[#D9E8F5]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge variant="coral">Clickable Locations</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-[#0E1418] sm:text-5xl">
              Well-connected across{" "}
              <span className="font-display italic font-normal text-[1.12em] text-[#1F6FD6]">
                Rohini &amp; Rani Bagh.
              </span>
            </h2>
          </div>

          <div className="flex w-full gap-1.5 rounded-full border border-[#D9E8F5] bg-[#EAF4FC] p-1 sm:w-auto sm:gap-2">
            {properties.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    "flex-1 rounded-full px-3 py-2 text-xs font-semibold transition cursor-pointer sm:flex-none sm:px-4",
                    active
                      ? "bg-[#0E1418] text-white shadow-sm"
                      : "text-[#526373] hover:text-[#0E1418]",
                  )}
                >
                  {item.name} · {item.area}
                </button>
              );
            })}
          </div>
        </SectionReveal>

        <motion.div
          key={pg.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
          className="mt-10 grid gap-8 lg:grid-cols-12 items-stretch"
        >
          <div className="flex min-w-0 flex-col justify-between rounded-[2rem] border border-[#D9E8F5] bg-[#F5FAFE] p-5 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white"
                  style={{ backgroundColor: pg.accentHex }}
                >
                  <MapPin className="size-3.5" />
                  {pg.name} — {pg.area}
                </span>
                <span className="text-[11px] font-medium text-[#526373]">
                  Clickable pin
                </span>
              </div>

              <AddressLinkCard
                href={pg.mapsUrl}
                address={pg.addressLine}
                subtitle={pg.landmarkNote}
                accentHex={pg.accentHex}
                className="mt-5 bg-white p-4"
              />

              <div className="mt-3 flex flex-wrap gap-2">
                <Button asChild size="sm" variant="default">
                  <a href={pg.mapsUrl} target="_blank" rel="noreferrer">
                    Open in Google Maps
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    void copyAddress(pg.id, pg.addressLine, pg.shortName)
                  }
                >
                  {copiedId === pg.id ? (
                    <>
                      <Check className="size-3.5 text-[#169C5E]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      Copy Address
                    </>
                  )}
                </Button>
              </div>

              <div className="mt-7">
                <NearbyPlacesGrid places={pg.nearby} />
              </div>
            </div>

            <Link
              href={pg.path}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E1418] hover:text-[#EE5428] transition"
            >
              View full {pg.name} gallery &amp; room details
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="relative min-h-[280px] min-w-0 overflow-hidden rounded-[2rem] border border-[#D9E8F5] bg-[#E8F3FC] shadow-sm sm:min-h-[360px] lg:col-span-7 lg:min-h-[420px]">
            <iframe
              title={`${pg.shortName} map preview`}
              src={pg.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[280px] w-full border-0 sm:min-h-[360px] lg:min-h-[420px]"
            />
            <a
              href={pg.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#0E1418] px-4 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-[#EE5428]"
            >
              <MapPin className="size-3.5" />
              Get Directions
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
