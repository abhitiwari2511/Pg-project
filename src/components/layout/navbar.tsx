"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronRight,
  Home,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { buildPhoneHref, buildWhatsAppHref } from "@/lib/format";
import { useScrolled } from "@/hooks/use-scrolled";
import { usePgData } from "@/components/providers/pg-data-provider";
import { BrandMark } from "@/components/shared/brand-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollProgressBar } from "@/components/motion/motion-primitives";

const NAV_LINKS = [
  { href: "/", label: "Home", dot: null },
  { href: "/girls-pg", label: "Girls PG", sub: "Rohini", dot: "#DC4C73" },
  { href: "/boys-pg", label: "Boys PG", sub: "Rani Bagh", dot: "#1F6FD6" },
  { href: "/#amenities", label: "Amenities", dot: null },
  { href: "/contact", label: "Contact", dot: null },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { siteConfig } = usePgData();
  const scrolled = useScrolled(24);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Main navigation"
        className={cn(
          "pointer-events-auto mx-auto flex h-[60px] max-w-5xl items-center justify-between rounded-full border bg-white/94 px-3 pl-4 backdrop-blur-xl transition-all duration-300",
          scrolled
            ? "border-[#CFE3F4] shadow-[0_18px_42px_-20px_rgba(24,78,132,0.34)]"
            : "border-white/80 shadow-[0_16px_38px_-18px_rgba(24,78,132,0.28)]",
        )}
      >
        <Link href="/" className="shrink-0 focus-visible:outline-none">
          <BrandMark />
        </Link>

        <div className="hidden md:flex items-center gap-0.5 lg:gap-2">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : !item.href.includes("#") && pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap lg:px-3.5 lg:text-[13.5px]",
                  active
                    ? "text-[#0E1418] font-semibold"
                    : "text-[#526373] hover:text-[#EE5428]",
                )}
              >
                {active ? (
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-[#0E1418]"
                  />
                ) : item.dot ? (
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full opacity-85"
                    style={{ backgroundColor: item.dot }}
                  />
                ) : null}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <a
            href={buildPhoneHref(siteConfig.phone)}
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-[#526373] hover:text-[#0E1418] transition"
            title="Available 24/7"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>24/7</span>
          </a>
          <Link
            href="/contact"
            className="group inline-flex h-9 items-center gap-2 rounded-full bg-[#EE5428] pl-4 pr-1.5 text-[12.5px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(238,84,40,0.65)] transition hover:bg-[#D6441B] lg:h-10 lg:gap-2.5 lg:pl-5 lg:text-[13.5px]"
          >
            <span className="lg:hidden">Enquire</span>
            <span className="hidden lg:inline">Enquire Now</span>
            <span className="flex size-6 items-center justify-center rounded-full bg-white/22 transition-transform group-hover:translate-x-0.5 lg:size-7">
              <ChevronRight className="size-3.5 lg:size-4" />
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex size-10 items-center justify-center rounded-full border border-[#D9E8F5] bg-[#F5FAFE] text-[#0E1418] transition hover:bg-[#0E1418] hover:text-white cursor-pointer"
              >
                <Menu className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex items-center justify-between pr-10">
                <SheetTitle>{siteConfig.brandName}</SheetTitle>
              </div>
              <p className="mt-1 text-xs font-medium text-[#526373]">
                Girls · Rohini &amp; Boys · Rani Bagh
              </p>

              <div className="mt-8 flex flex-col gap-2">
                {NAV_LINKS.map((item, idx) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : !item.href.includes("#") &&
                        pathname.startsWith(item.href);

                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        style={{ animationDelay: `${80 + idx * 45}ms` }}
                        className={cn(
                          "sheet-item-animate flex items-center justify-between rounded-2xl border px-4 py-3.5 transition",
                          active
                            ? "border-[#0E1418] bg-[#0E1418] text-white"
                            : "border-[#D9E8F5] bg-white text-[#0E1418] hover:border-[#8ABFE8]",
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          {item.dot ? (
                            <span
                              className="size-2.5 rounded-full"
                              style={{ backgroundColor: item.dot }}
                            />
                          ) : (
                            <Home className="size-4 opacity-55" />
                          )}
                          <span className="font-semibold text-[15px]">
                            {item.label}
                          </span>
                        </span>
                        {"sub" in item && item.sub ? (
                          <span
                            className={cn(
                              "text-xs font-medium",
                              active ? "text-white/75" : "text-[#526373]",
                            )}
                          >
                            {item.sub}
                          </span>
                        ) : (
                          <ChevronRight className="size-4 opacity-55" />
                        )}
                      </Link>
                    </SheetClose>
                  );
                })}
              </div>

              <div className="mt-auto space-y-3 border-t border-[#D9E8F5] pt-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#169C5E]">
                  <Sparkles className="size-3.5" />
                  <span>{siteConfig.availability}</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <Button asChild variant="default" size="sm" className="w-full">
                    <a href={buildPhoneHref(siteConfig.phone)}>
                      <Phone className="size-3.5" />
                      Call
                    </a>
                  </Button>
                  <Button asChild variant="whatsapp" size="sm" className="w-full">
                    <a
                      href={buildWhatsAppHref(
                        siteConfig.whatsapp,
                        `Hi ${siteConfig.brandName}! I would like to enquire about room availability.`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle className="size-3.5" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
                <p className="text-center text-[11px] text-[#526373]">
                  {siteConfig.phoneDisplay}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      <div className="mx-auto mt-1.5 max-w-[180px] overflow-hidden rounded-full bg-white/40 backdrop-blur-sm sm:max-w-xs">
        <ScrollProgressBar className="opacity-85" />
      </div>
    </header>
  );
}
