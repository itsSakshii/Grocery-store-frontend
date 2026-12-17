import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full rounded-3xl border border-[#CEDAB2] bg-[#FFFDF9] px-4 py-3 text-sm text-[#1E352D] shadow-xs transition-colors placeholder:text-[#6B847A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69A28F] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
