"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { applyBrandName, usePgData } from "@/components/providers/pg-data-provider";
import { Badge } from "@/components/ui/badge";
import { EDITORIAL_EASE, SectionReveal } from "@/components/motion/motion-primitives";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const { faqs, siteConfig } = usePgData();
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section className="overflow-x-clip py-20 sm:py-28 bg-sky-wash border-t border-[#D9E8F5]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="text-center">
          <Badge variant="default">Good To Know</Badge>
          <h2 className="mt-4 text-4xl font-bold tracking-[-0.03em] text-[#0E1418] sm:text-5xl">
            Frequently asked{" "}
            <span className="font-display italic font-normal text-[1.12em] text-[#EE5428]">
              questions.
            </span>
          </h2>
        </SectionReveal>

        <div className="mt-10 space-y-3">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-[#D9E8F5] bg-white shadow-xs transition hover:border-[#9EC9EB]"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="font-semibold text-[15px] text-[#0E1418]">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full border border-[#D9E8F5] bg-[#F5FAFE] text-[#0E1418] transition-transform duration-300",
                      isOpen && "rotate-45 bg-[#EE5428] text-white border-[#EE5428]",
                    )}
                  >
                    <Plus className="size-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-[#526373]">
                        {applyBrandName(item.answer, siteConfig.brandName)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
