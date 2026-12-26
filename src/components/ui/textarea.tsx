import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      "flex min-h-[104px] w-full rounded-2xl border border-[#D9E8F5] bg-white px-4 py-3 text-sm text-[#0E1418] shadow-xs transition placeholder:text-[#8699AA] focus-visible:border-[#5CA5E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CA5E8]/25 disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
