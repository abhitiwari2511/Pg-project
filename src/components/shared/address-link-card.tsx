import React from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function AddressLinkCard({
  href,
  address,
  subtitle,
  accentHex,
  className,
}: {
  href: string;
  address: string;
  subtitle?: string;
  accentHex: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group/map flex items-start gap-2.5 rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] px-4 py-3 text-sm text-[#0E1418] transition hover:border-[#EE5428]/50 hover:bg-white",
        className,
      )}
    >
      <MapPin
        className="mt-0.5 size-4 shrink-0"
        style={{ color: accentHex }}
      />
      <span className="flex-1 min-w-0">
        <span className="block font-semibold group-hover/map:text-[#EE5428] transition">
          {address}
        </span>
        {subtitle && (
          <span className="block mt-0.5 text-xs text-[#526373]">{subtitle}</span>
        )}
      </span>
      <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-[#526373] transition group-hover/map:text-[#EE5428] group-hover/map:translate-x-0.5 group-hover/map:-translate-y-0.5" />
    </a>
  );
}
