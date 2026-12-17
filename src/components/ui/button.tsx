import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69A28F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F4EE] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#24473B] text-[#F9F4EE] shadow-sm hover:bg-[#69A28F] hover:text-[#FFFDF9] hover:shadow-md",
        submerged:
          "bg-[#6CBC9F] text-[#172C25] shadow-sm hover:bg-[#69A28F] hover:text-[#FFFDF9]",
        moss:
          "bg-[#D6E8AC] text-[#1E352D] hover:bg-[#CEDAB2] shadow-xs",
        outline:
          "border border-[#69A28F]/40 bg-[#FFFDF9]/80 text-[#1E352D] hover:bg-[#B1D9B7]/35 hover:border-[#69A28F]",
        ghost:
          "text-[#1E352D] hover:bg-[#CEDAB2]/45",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 px-3.5 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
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
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
