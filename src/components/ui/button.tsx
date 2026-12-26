import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-center text-sm font-semibold tracking-tight transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[#EE5428]/40 focus-visible:ring-offset-2 active:scale-[0.98] cursor-pointer max-w-full sm:whitespace-nowrap",
  {
    variants: {
      variant: {
        default:
          "bg-[#0E1418] text-white shadow-[0_12px_28px_-12px_rgba(14,20,24,0.55)] hover:bg-[#1D2830]",
        coral:
          "bg-[#EE5428] text-white shadow-[0_12px_28px_-10px_rgba(238,84,40,0.55)] hover:bg-[#D6441B]",
        terracotta:
          "bg-[#EE5428] text-white shadow-[0_12px_28px_-10px_rgba(238,84,40,0.55)] hover:bg-[#D6441B]",
        whatsapp:
          "bg-[#169C5E] text-white shadow-[0_12px_28px_-12px_rgba(22,156,94,0.5)] hover:bg-[#12834F]",
        outline:
          "border border-[#D9E8F5] bg-white/90 text-[#0E1418] backdrop-blur-sm hover:border-[#8ABFE8] hover:bg-white shadow-xs",
        outlineLight:
          "border border-white/50 bg-white/20 text-white backdrop-blur-md hover:bg-white/30",
        ghost: "text-[#0E1418] hover:bg-[#0E1418]/6",
        light:
          "bg-white text-[#0E1418] shadow-[0_12px_30px_-14px_rgba(28,84,136,0.28)] hover:bg-[#F5FAFE]",
        girls:
          "bg-[#DC4C73] text-white shadow-[0_12px_28px_-12px_rgba(220,76,115,0.48)] hover:bg-[#C23B60]",
        boys:
          "bg-[#1F6FD6] text-white shadow-[0_12px_28px_-12px_rgba(31,111,214,0.48)] hover:bg-[#175BB3]",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-[15px]",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
