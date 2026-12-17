import { useEffect, useState } from "react";
import { Leaf, RotateCcw, Search, ShoppingBag, Sparkles, Wheat } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onFocusSearch: () => void;
  onReplaySplash: () => void;
}

export function Navbar({
  cartCount,
  onOpenCart,
  onFocusSearch,
  onReplaySplash,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      if (!supportsScrollTimeline) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? Math.min(1, y / max) : 0);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "py-2.5 bg-[#F9F4EE]/88 backdrop-blur-md border-b border-[#CEDAB2]/75 shadow-[0_8px_32px_rgba(36,71,59,0.06)]"
          : "py-4 bg-transparent"
      )}
    >
      {/* Top scroll progress indicator */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar fixed inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#69A28F] via-[#6CBC9F] to-[#D6E8AC]"
        style={
          scrollProgress > 0
            ? { transform: `scaleX(${scrollProgress})` }
            : undefined
        }
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69A28F] rounded-full pr-2"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#69A28F] text-[#FFFDF9] shadow-sm transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
            <Wheat className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#D6E8AC] text-[#1E352D] ring-2 ring-[#F9F4EE]">
              <Leaf className="h-2 w-2" />
            </span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-script text-2xl font-bold tracking-wide text-[#24473B]">
              Emerald Isle
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#69A28F]">
              Wheat, Rice &amp; Farm Grocer
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-[#CEDAB2]/80 bg-[#FFFDF9]/80 px-2 py-1 backdrop-blur-sm md:flex"
        >
          {[
            { label: "Categories", href: "#categories" },
            { label: "Fresh Aisle", href: "#aisle" },
            { label: "Farm Story", href: "#story" },
            { label: "Harvest Box", href: "#impact" },
            { label: "Ask Query", href: "#query" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-[#24473B] transition-colors hover:bg-[#B1D9B7]/45 hover:text-[#1E352D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onReplaySplash}
            aria-label="Replay Wheat and Rice intro splash"
            className="hidden sm:inline-flex text-xs text-[#24473B]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#69A28F]" />
            Intro
          </Button>

          <Badge
            variant="moss"
            className="hidden lg:inline-flex font-medium text-[#1E352D]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#24473B]" />
            25 min delivery
          </Badge>

          <Button
            variant="outline"
            size="icon"
            onClick={onFocusSearch}
            aria-label="Search fresh groceries"
            className="bg-[#FFFDF9]/90"
          >
            <Search className="h-4 w-4 text-[#24473B]" />
          </Button>

          <Button
            variant="default"
            onClick={onOpenCart}
            className="relative pl-4 pr-4"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Basket</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 24 }}
              className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D6E8AC] px-1.5 text-xs font-bold text-[#1E352D]"
            >
              {cartCount}
            </motion.span>
          </Button>
        </div>
      </div>
    </header>
  );
}
