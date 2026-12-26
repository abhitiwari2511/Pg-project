import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-11 w-full rounded-2xl border border-[#D9E8F5] bg-white px-4 py-2 text-sm text-[#0E1418] shadow-xs transition placeholder:text-[#8699AA] focus-visible:border-[#5CA5E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CA5E8]/25 disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
