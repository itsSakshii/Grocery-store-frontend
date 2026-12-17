import { useRef } from "react";
import {
  ArrowRight,
  Clock,
  Leaf,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { GroceryItem } from "@/types/store";

interface HeroSectionProps {
  featuredCrate: GroceryItem;
  onAddFeatured: (item: GroceryItem) => void;
}

const PALETTE_SWATCHES = [
  { name: "Winter Fern", hex: "#69A28F" },
  { name: "Submerged", hex: "#6CBC9F" },
  { name: "Frosted Teal", hex: "#B1D9B7" },
  { name: "Sage Leaf", hex: "#CEDAB2" },
  { name: "Silver Moss", hex: "#D6E8AC" },
];

export function HeroSection({
  featuredCrate,
  onAddFeatured,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 linen-texture"
    >
      {/* Soft Botanical Ambient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#B1D9B7]/40 blur-3xl animate-botanical-float"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#D6E8AC]/45 blur-3xl animate-botanical-float-slow"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Story & CTAs */}
          <div className="relative z-10 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <Badge variant="fern" className="py-1.5 px-3.5 text-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#69A28F]" />
                Morning Harvest Window Open
              </Badge>
              <div
                aria-label="Emerald Isle seasonal palette"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CEDAB2] bg-[#FFFDF9]/85 px-3 py-1.5"
              >
                {PALETTE_SWATCHES.map((s) => (
                  <span
                    key={s.name}
                    title={s.name}
                    className="h-3 w-3 rounded-full ring-1 ring-[#1E352D]/10 transition-transform hover:scale-125"
                    style={{ backgroundColor: s.hex }}
                  />
                ))}
                <span className="ml-1 text-[11px] font-medium text-[#4A685C]">
                  Seasonal Edit
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-4xl font-semibold tracking-tight text-[#1E352D] sm:text-6xl lg:text-[4rem] lg:leading-[1.04]"
            >
              Morning-picked{" "}
              <span className="relative inline-block italic font-normal text-[#24473B]">
                wheat, rice
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 16"
                  className="absolute -bottom-1.5 left-0 w-full text-[#6CBC9F]"
                  fill="none"
                >
                  <motion.path
                    d="M3 11C56 3 158 2 217 10"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }}
                  />
                </svg>
              </span>{" "}
              &amp; farm groceries.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#4A685C] sm:text-lg"
            >
              From aged Himalayan basmati sacks and stone-milled emmer wheat to
              dewy greens and heritage sourdough — sourced from 18 organic
              valley farms and delivered within 25 minutes.
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button size="lg" asChild className="group shadow-md">
                <a href="#aisle">
                  Shop Dawn Harvest
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#story">Explore Our Farms</a>
              </Button>
            </motion.div>

            {/* Trust Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-[#CEDAB2]/80 pt-6 sm:max-w-lg"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-[#1E352D]">
                  <Clock className="h-4 w-4 text-[#69A28F]" />
                  <span>25 mins</span>
                </div>
                <p className="text-xs text-[#4A685C]">Electric courier drop</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-[#1E352D]">
                  <Leaf className="h-4 w-4 text-[#6CBC9F]" />
                  <span>Zero Plastic</span>
                </div>
                <p className="text-xs text-[#4A685C]">Returnable crates</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-[#1E352D]">
                  <Star className="h-4 w-4 fill-[#B8963E] text-[#B8963E]" />
                  <span>4.98 / 5</span>
                </div>
                <p className="text-xs text-[#4A685C]">4,200+ locals love us</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Parallax Photo Showcase & Floating Glass Cards */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: imageY }}
              className="relative"
            >
              {/* Decorative Frosted Teal Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-[#B1D9B7]/65 via-[#CEDAB2]/45 to-[#D6E8AC]/60 blur-[1px]"
              />

              <div className="relative overflow-hidden rounded-[2.25rem] border border-[#FFFDF9]/80 bg-[#FFFDF9] p-2.5 shadow-[0_24px_60px_rgba(36,71,59,0.14)]">
                <div className="relative overflow-hidden rounded-[1.75rem]">
                  <img
                    src="/images/hero-harvest.jpg"
                    alt="Woven market crate filled with fresh organic greens, avocados, heirloom green tomatoes, pears, sourdough bread, and green grapes on warm linen"
                    width={1200}
                    height={900}
                    fetchPriority="high"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />

                  {/* Subtle gradient bottom scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1E352D]/45 via-[#1E352D]/10 to-transparent"
                  />

                  {/* Top-left Cold-Chain Pill */}
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[#FFFDF9]/60 bg-[#F9F4EE]/90 px-3.5 py-1.5 text-xs font-semibold text-[#1E352D] shadow-sm backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#6CBC9F] animate-pulse" />
                    Harvested 05:30 AM • 4°C Cold-Chain
                  </div>
                </div>
              </div>

              {/* Floating Quick-Add Basket Card */}
              <motion.div
                style={{ y: badgeY }}
                initial={{ opacity: 0, x: -24, y: 18 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 z-20 flex items-center gap-3.5 rounded-3xl border border-[#CEDAB2] bg-[#FFFDF9]/95 p-3.5 shadow-[0_18px_40px_rgba(36,71,59,0.14)] backdrop-blur-md max-w-xs"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D6E8AC] text-[#1E352D]">
                  <Truck className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-semibold text-[#1E352D]">
                    {featuredCrate.name}
                  </p>
                  <p className="text-xs text-[#4A685C]">
                    ${featuredCrate.price.toFixed(2)} • {featuredCrate.unit}
                  </p>
                </div>
                <Button
                  size="icon"
                  variant="submerged"
                  onClick={() => onAddFeatured(featuredCrate)}
                  aria-label={`Quick add ${featuredCrate.name}`}
                  className="h-9 w-9 shrink-0 rounded-full"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </motion.div>

              {/* Floating Top-Right Certification Pill */}
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="hidden sm:flex absolute -right-4 top-10 z-20 items-center gap-2.5 rounded-2xl border border-[#B1D9B7] bg-[#FFFDF9]/92 px-4 py-2.5 shadow-lg backdrop-blur-md animate-botanical-float"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#B1D9B7]/60 text-[#24473B]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#1E352D]">
                    100% Certified Organic
                  </p>
                  <p className="text-[11px] text-[#4A685C]">
                    Lab-tested soil & water
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
