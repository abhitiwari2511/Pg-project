import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-tight transition-colors shadow-[0_6px_18px_-12px_rgba(28,84,136,0.28)] sm:px-3.5 sm:whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-[#D9E8F5] bg-white text-[#0E1418]",
        terracotta: "border-[#EE5428]/20 bg-[#FFF0EB] text-[#C83D16]",
        coral: "border-[#EE5428]/20 bg-[#FFF0EB] text-[#C83D16]",
        girls: "border-[#DC4C73]/25 bg-[#FDECF1] text-[#B32E52]",
        boys: "border-[#1F6FD6]/25 bg-[#E8F2FD] text-[#1754A6]",
        brass: "border-[#B9DEFA] bg-[#EAF4FD] text-[#1B5EA8]",
        dark: "border-white/25 bg-white/85 text-[#0E1418] backdrop-blur-md",
        outline: "border-[#D9E8F5] bg-white/75 text-[#526373]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
