import { useState } from "react";
import { Check, Leaf, Sun, ThermometerSnowflake, Truck } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { GroceryItem } from "@/types/store";
import { cn } from "@/lib/utils";

interface FarmStorySectionProps {
  onAddBox: (item: GroceryItem) => void;
}

const HARVEST_TIMELINE = [
  {
    time: "05:30 AM",
    title: "Dew-Picked in the Valley",
    desc: "Partner growers harvest greens & heirloom produce only once order demand locks in.",
    icon: Sun,
    color: "bg-[#D6E8AC] text-[#1E352D]",
  },
  {
    time: "07:00 AM",
    title: "4°C Botanical Cold-Crated",
    desc: "Packed in sanitized wicker & reusable linen-lined crates with zero single-use plastic.",
    icon: ThermometerSnowflake,
    color: "bg-[#B1D9B7] text-[#1E352D]",
  },
  {
    time: "08:15 AM",
    title: "25-Min Electric Drop",
    desc: "Whisper-quiet cargo bikes bring the farmstead straight to your front porch.",
    icon: Truck,
    color: "bg-[#6CBC9F] text-[#172C25]",
  },
];

const BOX_PLANS = [
  {
    id: "box-solo",
    tier: "Solo Crate",
    items: "8 seasonal picks • 3.2 kg",
    price: 29.0,
    save: "Save 12%",
    desc: "Ideal for 1–2 crisp cooking days of organic greens, avocados & sourdough.",
  },
  {
    id: "box-duo",
    tier: "Duo Harvest",
    items: "14 seasonal picks • 5.8 kg",
    price: 46.0,
    save: "Save 18%",
    desc: "Our bestseller: produce, cold-pressed elixirs, pasture dairy & artisan loaf.",
  },
  {
    id: "box-family",
    tier: "Family Estate",
    items: "22 seasonal picks • 9.5 kg",
    price: 72.0,
    save: "Save 24%",
    desc: "Full weekly kitchen replenishment with wildflower honey & single-estate olive oil.",
  },
];

export function FarmStorySection({ onAddBox }: FarmStorySectionProps) {
  const [selectedPlanIdx, setSelectedPlanIdx] = useState(1);
  const activePlan = BOX_PLANS[selectedPlanIdx];

  const handleAddBox = () => {
    onAddBox({
      id: activePlan.id,
      name: `Emerald Isle ${activePlan.tier}`,
      subtitle: activePlan.desc,
      category: "produce",
      price: activePlan.price,
      unit: activePlan.items,
      origin: "18 Valley Farms",
      harvestedAt: "Curated Weekly",
      rating: 5.0,
      badge: activePlan.save,
      tone: "winter-fern",
      image: "/images/hero-harvest.jpg",
      tags: ["Curated Box", "Zero Plastic"],
    });
  };

  return (
    <section id="story" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.5rem] border border-[#CEDAB2] bg-[#FFFDF9] shadow-[0_20px_60px_rgba(36,71,59,0.08)]">
          <div className="grid lg:grid-cols-12">
            {/* Left Visual Story Banner */}
            <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-[580px]">
              <img
                src="/images/farm-story.jpg"
                alt="Sunlit organic farmstead and glass greenhouse surrounded by misty emerald rows"
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1E352D]/80 via-[#1E352D]/20 to-transparent"
              />

              {/* Timeline Steps Overlaid cleanly at bottom */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 space-y-2.5">
                {HARVEST_TIMELINE.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.time}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: i * 0.1 }}
                      className="flex items-start gap-3 rounded-2xl border border-[#FFFDF9]/25 bg-[#F9F4EE]/92 p-3 backdrop-blur-md"
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                          step.color
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#69A28F]">
                            {step.time}
                          </span>
                          <span className="font-display text-sm font-semibold text-[#1E352D]">
                            {step.title}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#4A685C]">
                          {step.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Harvest Crate Customizer */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <div>
                <Badge variant="sage" className="mb-3">
                  <Leaf className="h-3.5 w-3.5 text-[#24473B]" />
                  Weekly Harvest Crate
                </Badge>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1E352D] sm:text-4xl">
                  From greenhouse mist to your kitchen counter
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A685C]">
                  Skip supermarket cold storage. Pick a curated seasonal box
                  tailored to your household — packed in our signature Winter
                  Fern returnable crates.
                </p>

                {/* Interactive Plan Selector */}
                <div className="mt-7 space-y-3" role="radiogroup" aria-label="Harvest box sizes">
                  {BOX_PLANS.map((plan, idx) => {
                    const selected = idx === selectedPlanIdx;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setSelectedPlanIdx(idx)}
                        className={cn(
                          "w-full rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69A28F]",
                          selected
                            ? "border-[#69A28F] bg-[#B1D9B7]/28 shadow-sm"
                            : "border-[#CEDAB2]/80 bg-[#F9F4EE]/60 hover:bg-[#CEDAB2]/25"
                        )}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={cn(
                                "flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
                                selected
                                  ? "border-[#24473B] bg-[#24473B] text-[#FFFDF9]"
                                  : "border-[#69A28F]/50 bg-[#FFFDF9]"
                              )}
                            >
                              {selected && <Check className="h-3 w-3" />}
                            </span>
                            <span className="font-display text-lg font-semibold text-[#1E352D]">
                              {plan.tier}
                            </span>
                            <span className="rounded-full bg-[#D6E8AC] px-2.5 py-0.5 text-[11px] font-bold text-[#1E352D]">
                              {plan.save}
                            </span>
                          </div>
                          <span className="font-display text-xl font-bold text-[#24473B]">
                            ${plan.price.toFixed(2)}
                          </span>
                        </div>
                        <p className="mt-1.5 pl-7 text-xs font-medium text-[#69A28F]">
                          {plan.items}
                        </p>
                        <p className="mt-1 pl-7 text-xs text-[#4A685C]">
                          {plan.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#CEDAB2]/70 pt-6">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#4A685C]">
                    Selected Harvest
                  </span>
                  <div className="font-display text-2xl font-bold text-[#1E352D]">
                    {activePlan.tier} • ${activePlan.price.toFixed(2)}
                  </div>
                </div>
                <Button size="lg" variant="submerged" onClick={handleAddBox}>
                  Add Crate to Basket
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
