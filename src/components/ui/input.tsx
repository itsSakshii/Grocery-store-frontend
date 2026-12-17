import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-full border border-[#CEDAB2] bg-[#FFFDF9] px-4 py-2 text-sm text-[#1E352D] shadow-xs transition-colors placeholder:text-[#6B847A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69A28F] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
