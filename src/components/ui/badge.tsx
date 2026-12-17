import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        fern: "border-[#69A28F]/30 bg-[#69A28F]/15 text-[#24473B]",
        submerged: "border-[#6CBC9F]/40 bg-[#6CBC9F]/25 text-[#172C25]",
        frosted: "border-[#B1D9B7] bg-[#B1D9B7]/45 text-[#1E352D]",
        sage: "border-[#CEDAB2] bg-[#CEDAB2]/60 text-[#1E352D]",
        moss: "border-[#D6E8AC] bg-[#D6E8AC]/80 text-[#1E352D]",
        outline: "border-[#69A28F]/40 bg-[#FFFDF9]/80 text-[#24473B]",
      },
    },
    defaultVariants: {
      variant: "frosted",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
