import { Recycle, Sprout, Star, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const IMPACT_STATS = [
  {
    value: "42,800+",
    label: "Plastic bags avoided",
    sub: "Via circular wicker & glass bottle returns",
    bg: "bg-[#B1D9B7]/45 border-[#B1D9B7]",
    icon: Recycle,
  },
  {
    value: "18 Farms",
    label: "Within 60 km radius",
    sub: "Harvest-to-door freshness under 6 hours",
    bg: "bg-[#CEDAB2]/55 border-[#CEDAB2]",
    icon: Sprout,
  },
  {
    value: "4,200+",
    label: "Weekly Emerald households",
    sub: "98.6% on-time electric courier delivery",
    bg: "bg-[#D6E8AC]/60 border-[#D6E8AC]",
    icon: Users,
  },
];

const REVIEWS = [
  {
    quote:
      "The Tuscan kale still had morning dew on the stems and the sourdough arrived genuinely warm. Nothing compares to this freshness.",
    author: "Elena M.",
    neighborhood: "Oakwood District",
  },
  {
    quote:
      "Leaving out our empty milk bottles for the courier to swap feels magical. My fridge looks like an organic botanical market.",
    author: "Marcus T.",
    neighborhood: "Harborview",
  },
  {
    quote:
      "Best cold-pressed green elixir in town and I love knowing every single farm it came from.",
    author: "Priya R.",
    neighborhood: "Fernhill Gardens",
  },
];

export function ImpactSection() {
  return (
    <section id="impact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <Badge variant="moss" className="mb-3">
            Community & Earth
          </Badge>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1E352D] sm:text-4xl">
            Grown with care, delivered with zero waste
          </h2>
        </div>

        {/* Palette Bento Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {IMPACT_STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`rounded-[2rem] border p-7 ${stat.bg}`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFFDF9] text-[#24473B] shadow-xs">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-5 font-display text-4xl font-bold text-[#1E352D]">
                  {stat.value}
                </div>
                <div className="mt-1 text-base font-semibold text-[#1E352D]">
                  {stat.label}
                </div>
                <p className="mt-1.5 text-sm text-[#39554A]">{stat.sub}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((rev, i) => (
            <motion.blockquote
              key={rev.author}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex flex-col justify-between rounded-[1.85rem] border border-[#CEDAB2]/80 bg-[#FFFDF9] p-6 shadow-xs"
            >
              <div>
                <div className="flex gap-1 text-[#B8963E]">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star key={starIdx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#24473B]">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 flex items-center justify-between border-t border-[#CEDAB2]/50 pt-4 text-xs">
                <span className="font-bold text-[#1E352D]">{rev.author}</span>
                <span className="text-[#4A685C]">{rev.neighborhood}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
