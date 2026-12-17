import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORY_TILES, TONE_STYLES } from "@/data/groceries";
import type { CategoryId } from "@/types/store";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CategoryShowcaseProps {
  onSelectCategory: (category: Exclude<CategoryId, "all">) => void;
}

export function CategoryShowcase({ onSelectCategory }: CategoryShowcaseProps) {
  return (
    <section id="categories" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Badge variant="frosted" className="mb-3">
              Curated Aisles
            </Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1E352D] sm:text-4xl">
              Explore the morning market
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A685C]">
            Every aisle is color-coded by harvest freshness — from deep Winter
            Fern greens to crisp Silver Moss pantry treasures.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_TILES.map((cat, idx) => {
            const tone = TONE_STYLES[cat.tone];
            return (
              <motion.button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-[2rem] border text-left transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(36,71,59,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69A28F] cursor-pointer",
                  tone.border,
                  "bg-[#FFFDF9]"
                )}
              >
                {/* Swatch Accent Header Strip */}
                <div
                  className="h-2.5 w-full"
                  style={{ backgroundColor: cat.bgHex }}
                />

                <div className="relative m-3 overflow-hidden rounded-[1.4rem]">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    width={600}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#1E352D] shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-5 pb-6 pt-2">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[#1E352D]">
                        {cat.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A685C]">
                      {cat.tagline}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
                        tone.pill
                      )}
                    >
                      {cat.itemCount} fresh picks
                    </span>
                    <span className="text-xs font-semibold text-[#24473B] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      Browse aisle →
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
