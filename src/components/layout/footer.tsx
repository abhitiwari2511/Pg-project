"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { buildPhoneHref, buildWhatsAppHref } from "@/lib/format";
import { usePgData } from "@/components/providers/pg-data-provider";
import { BrandMark } from "@/components/shared/brand-mark";

export function Footer() {
  const { siteConfig, properties } = usePgData();
  const waHref = buildWhatsAppHref(
    siteConfig.whatsapp,
    `Hi ${siteConfig.brandName}! I would like details about your Girls PG (Rohini) or Boys PG (Rani Bagh).`,
  );

  return (
    <footer className="relative overflow-hidden border-t border-[#D9E8F5] bg-gradient-to-b from-[#F5FAFE] via-[#DCEEFB] to-[#9ACDF4] text-[#0E1418]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-0 right-0 h-44 opacity-70"
      >
        <div className="absolute bottom-0 left-[-6%] h-40 w-[38%] rounded-full bg-white/80 blur-2xl" />
        <div className="absolute bottom-4 left-[28%] h-44 w-[42%] rounded-full bg-white/75 blur-2xl" />
        <div className="absolute bottom-0 right-[-8%] h-36 w-[36%] rounded-full bg-white/85 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="rounded-[2rem] border border-white/80 bg-white/78 p-6 shadow-[0_24px_64px_-30px_rgba(24,78,132,0.28)] backdrop-blur-xl sm:rounded-[2.5rem] sm:p-10 lg:p-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4 space-y-4">
              <Link href="/" className="inline-block">
                <BrandMark />
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-[#526373]">
                Bright, welcoming PG residences in North-West Delhi — separate
                homes for girls in Rohini and boys in Rani Bagh, with{" "}
                <span className="font-medium text-[#0E1418]">
                  ghar jaisa khana
                </span>
                , fast Wi-Fi, daily maid care and 24/7 support.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D9E8F5] bg-[#F5FAFE] px-3.5 py-1.5 text-xs font-semibold text-[#169C5E]">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{siteConfig.availability}</span>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EE5428]">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#526373]">
                <li>
                  <Link href="/" className="hover:text-[#0E1418] transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/girls-pg"
                    className="hover:text-[#DC4C73] transition"
                  >
                    Girls PG — Rohini
                  </Link>
                </li>
                <li>
                  <Link
                    href="/boys-pg"
                    className="hover:text-[#1F6FD6] transition"
                  >
                    Boys PG — Rani Bagh
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#amenities"
                    className="hover:text-[#0E1418] transition"
                  >
                    Amenities &amp; Khana
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-[#0E1418] transition"
                  >
                    Contact &amp; Visit
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EE5428]">
                Clickable Addresses
              </h3>
              <div className="space-y-3">
                {properties.map((pg) => (
                  <a
                    key={pg.id}
                    href={pg.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] p-3.5 transition hover:border-[#EE5428]/50 hover:bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E1418]">
                        <MapPin
                          className="size-3.5"
                          style={{ color: pg.accentHex }}
                        />
                        {pg.name} · {pg.area}
                      </span>
                      <ArrowUpRight className="size-3.5 text-[#526373] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EE5428]" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#526373]">
                      {pg.addressLine}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EE5428]">
                Talk To Us
              </h3>
              <div className="space-y-2.5">
                <a
                  href={buildPhoneHref(siteConfig.phone)}
                  className="flex items-center gap-3 rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] px-4 py-3 text-sm font-semibold text-[#0E1418] transition hover:bg-white"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#FFF0EB] text-[#EE5428]">
                    <Phone className="size-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-[#526373]">
                      Call 24/7
                    </span>
                    {siteConfig.phoneDisplay}
                  </span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] px-4 py-3 text-sm font-semibold text-[#0E1418] transition hover:bg-white"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-emerald-50 text-[#169C5E]">
                    <MessageCircle className="size-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-[#526373]">
                      WhatsApp
                    </span>
                    {siteConfig.whatsappDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-[#D9E8F5] pt-6 text-xs text-[#526373] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 {siteConfig.brandName}. All rights reserved.</p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 font-medium text-[#526373] transition hover:text-[#0E1418]"
            >
              <Lock className="size-3.5" />
              <span>Owner Panel</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
