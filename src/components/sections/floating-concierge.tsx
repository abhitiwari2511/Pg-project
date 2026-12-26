"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";
import { buildPhoneHref, buildWhatsAppHref } from "@/lib/format";
import { usePgData } from "@/components/providers/pg-data-provider";

export function FloatingConcierge() {
  const { siteConfig } = usePgData();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.22 }}
            className="w-[calc(100vw-2rem)] max-w-[276px] rounded-3xl border border-[#D9E8F5] bg-white/95 p-4 shadow-[0_24px_50px_-18px_rgba(24,78,132,0.38)] backdrop-blur-xl text-[#0E1418]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#169C5E]">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                24/7 Live Help
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick contact"
                className="rounded-full p-1 text-[#526373] hover:bg-[#EAF4FC] cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>
            <p className="mt-2 text-lg font-semibold leading-snug tracking-tight">
              Need a room in{" "}
              <span className="font-display italic text-[22px] text-[#EE5428]">
                Rohini
              </span>{" "}
              or{" "}
              <span className="font-display italic text-[22px] text-[#1F6FD6]">
                Rani Bagh
              </span>
              ?
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <a
                href={buildWhatsAppHref(
                  siteConfig.whatsapp,
                  `Hi ${siteConfig.brandName}! I am looking for a room (Girls PG Rohini / Boys PG Rani Bagh). Please share details.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#169C5E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#12834F]"
              >
                <MessageCircle className="size-4" />
                Chat on WhatsApp
              </a>
              <a
                href={buildPhoneHref(siteConfig.phone)}
                className="flex items-center justify-center gap-2 rounded-full border border-[#D9E8F5] bg-[#F5FAFE] px-4 py-2.5 text-sm font-semibold text-[#0E1418] transition hover:bg-[#EAF4FC]"
              >
                <Phone className="size-4" />
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen((v) => !v)}
        aria-label="Open 24/7 quick contact"
        className="flex items-center gap-2 rounded-full bg-[#0E1418] px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_14px_34px_-10px_rgba(14,20,24,0.5)] ring-1 ring-white/25 cursor-pointer sm:gap-2.5 sm:px-4 sm:py-3 sm:text-sm"
      >
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
        </span>
        {open ? (
          <span>Close</span>
        ) : (
          <span className="inline-flex items-center gap-1.5">
            <MessageCircle className="size-4 text-[#EE5428]" />
            <span>24/7 Help</span>
          </span>
        )}
      </motion.button>
    </div>
  );
}
