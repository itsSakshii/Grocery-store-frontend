import { Heart, MapPin, Minus, Plus, Search, Sparkles, Star } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GROCERY_ITEMS, TONE_STYLES } from "@/data/groceries";
import type { CategoryId, GroceryItem } from "@/types/store";
import { cn } from "@/lib/utils";

interface FeaturedAisleProps {
  activeCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  cartQuantities: Record<string, number>;
  favorites: Record<string, boolean>;
  onAdd: (item: GroceryItem) => void;
  onDecrement: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

const CATEGORY_TABS: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All Harvest" },
  { id: "grains", label: "Wheat & Rice" },
  { id: "produce", label: "Produce" },
  { id: "bakery", label: "Bakery" },
  { id: "dairy", label: "Dairy & Juices" },
  { id: "pantry", label: "Pantry" },
];

export function FeaturedAisle({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  searchInputRef,
  cartQuantities,
  favorites,
  onAdd,
  onDecrement,
  onToggleFavorite,
}: FeaturedAisleProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = GROCERY_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.subtitle.toLowerCase().includes(normalizedQuery) ||
      item.origin.toLowerCase().includes(normalizedQuery) ||
      item.tags.some((t) => t.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="aisle"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-[#F9F4EE] via-[#F4EFE7] to-[#F9F4EE]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Search */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge variant="submerged" className="mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Today&apos;s Pickings
            </Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1E352D] sm:text-4xl">
              Fresh off the harvest crates
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#4A685C]">
              Tap any item to add it straight to your insulated crate. Orders
              over $35 unlock complimentary electric courier delivery.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#69A28F]" />
            <Input
              ref={searchInputRef}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search kale, sourdough, honey..."
              aria-label="Filter groceries"
              className="pl-10 pr-4"
            />
          </div>
        </div>

        {/* shadcn Tabs Filter */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Tabs
            value={activeCategory}
            onValueChange={(val) => onCategoryChange(val as CategoryId)}
          >
            <TabsList>
              {CATEGORY_TABS.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <span className="text-xs font-medium text-[#4A685C]">
            Showing{" "}
            <strong className="text-[#1E352D]">{filteredItems.length}</strong>{" "}
            seasonal selections
          </span>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[#69A28F]/40 bg-[#FFFDF9] p-12 text-center">
            <p className="font-display text-xl font-semibold text-[#1E352D]">
              No harvest picks matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#4A685C]">
              Try clearing your filter or browsing all seasonal aisles.
            </p>
            <Button
              variant="outline"
              className="mt-5"
              onClick={() => {
                onSearchChange("");
                onCategoryChange("all");
              }}
            >
              Reset filters
            </Button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => {
                const qty = cartQuantities[item.id] ?? 0;
                const isFav = Boolean(favorites[item.id]);
                const tone = TONE_STYLES[item.tone];

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "group relative flex flex-col overflow-hidden rounded-[1.85rem] border bg-[#FFFDF9] p-3 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(36,71,59,0.1)]",
                      tone.border
                    )}
                  >
                    {/* Image Box */}
                    <div className="relative overflow-hidden rounded-[1.35rem] bg-[#F2EBE1]">
                      <img
                        src={item.image}
                        alt={item.name}
                        width={500}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[5/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Badge */}
                      <span
                        className={cn(
                          "absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold shadow-xs",
                          tone.pill
                        )}
                      >
                        {item.badge}
                      </span>

                      {/* Favorite toggle */}
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(item.id)}
                        aria-label={
                          isFav
                            ? `Remove ${item.name} from favorites`
                            : `Save ${item.name} to favorites`
                        }
                        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#1E352D] shadow-xs backdrop-blur-sm transition-transform hover:scale-110 cursor-pointer"
                      >
                        <Heart
                          className={cn(
                            "h-4 w-4 transition-colors",
                            isFav
                              ? "fill-[#69A28F] text-[#69A28F]"
                              : "text-[#4A685C]"
                          )}
                        />
                      </button>

                      {/* Harvest Time Chip */}
                      <div className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-full bg-[#FFFDF9]/90 px-2.5 py-1 text-[11px] font-medium text-[#24473B] backdrop-blur-sm">
                        <MapPin className="h-3 w-3 text-[#69A28F]" />
                        {item.origin}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-3.5">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#4A685C]">
                          <span>{item.harvestedAt}</span>
                          <span className="inline-flex items-center gap-1 text-[#1E352D]">
                            <Star className="h-3 w-3 fill-[#B8963E] text-[#B8963E]" />
                            {item.rating.toFixed(1)}
                          </span>
                        </div>

                        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#1E352D]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#4A685C] line-clamp-2">
                          {item.subtitle}
                        </p>

                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className={cn(
                                "rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                                tone.softBg,
                                tone.text
                              )}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Price & Interactive Stepper */}
                      <div className="mt-4 flex items-center justify-between border-t border-[#CEDAB2]/55 pt-3">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-display text-xl font-bold text-[#1E352D]">
                              ${item.price.toFixed(2)}
                            </span>
                            {item.originalPrice && (
                              <span className="text-xs text-[#6B847A] line-through">
                                ${item.originalPrice.toFixed(2)}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-[#4A685C]">
                            {item.unit}
                          </span>
                        </div>

                        {qty === 0 ? (
                          <Button
                            size="sm"
                            variant="default"
                            onClick={() => onAdd(item)}
                            className="gap-1.5"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add
                          </Button>
                        ) : (
                          <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            className="inline-flex items-center gap-1 rounded-full bg-[#24473B] p-1 text-[#FFFDF9]"
                          >
                            <button
                              type="button"
                              onClick={() => onDecrement(item.id)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#69A28F] transition-colors cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-5 text-center text-xs font-bold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onAdd(item)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#69A28F] transition-colors cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
