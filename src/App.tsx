import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Check, ShoppingBag } from "lucide-react";
import { SplashScreen } from "@/components/SplashScreen";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HarvestMarquee } from "@/components/HarvestMarquee";
import { CategoryShowcase } from "@/components/CategoryShowcase";
import { FeaturedAisle } from "@/components/FeaturedAisle";
import { FarmStorySection } from "@/components/FarmStorySection";
import { ImpactSection } from "@/components/ImpactSection";
import { QuerySection } from "@/components/QuerySection";
import { CartDrawer } from "@/components/CartDrawer";
import { FooterSection } from "@/components/FooterSection";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GROCERY_ITEMS } from "@/data/groceries";
import type { CartEntry, CategoryId, GroceryItem } from "@/types/store";

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartMap, setCartMap] = useState<Record<string, CartEntry>>({});
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [toastItem, setToastItem] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (name: string) => {
    setToastItem(name);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastItem(null), 2400);
  };

  const handleAdd = (item: GroceryItem) => {
    setCartMap((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          quantity: (existing?.quantity ?? 0) + 1,
        },
      };
    });
    showToast(item.name);
  };

  const handleDecrement = (id: string) => {
    setCartMap((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return {
        ...prev,
        [id]: { ...existing, quantity: existing.quantity - 1 },
      };
    });
  };

  const handleRemove = (id: string) => {
    setCartMap((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleClear = () => setCartMap({});

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectCategory = (category: Exclude<CategoryId, "all">) => {
    setActiveCategory(category);
    const el = document.getElementById("aisle");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleFocusSearch = () => {
    const el = document.getElementById("aisle");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => searchInputRef.current?.focus(), 350);
  };

  const cartEntries = Object.values(cartMap);
  const cartCount = cartEntries.reduce((sum, e) => sum + e.quantity, 0);
  const cartQuantities: Record<string, number> = {};
  for (const entry of cartEntries) {
    cartQuantities[entry.item.id] = entry.quantity;
  }

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider>
        <div className="min-h-screen bg-[#F9F4EE] text-[#1E352D]">
          <AnimatePresence>
            {showSplash && (
              <SplashScreen onEnter={() => setShowSplash(false)} />
            )}
          </AnimatePresence>

          <Navbar
            cartCount={cartCount}
            onOpenCart={() => setCartOpen(true)}
            onFocusSearch={handleFocusSearch}
            onReplaySplash={() => setShowSplash(true)}
          />

          <main>
            <HeroSection
              featuredCrate={GROCERY_ITEMS[0]}
              onAddFeatured={handleAdd}
            />

            <HarvestMarquee />

            <CategoryShowcase onSelectCategory={handleSelectCategory} />

            <FeaturedAisle
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              searchInputRef={searchInputRef}
              cartQuantities={cartQuantities}
              favorites={favorites}
              onAdd={handleAdd}
              onDecrement={handleDecrement}
              onToggleFavorite={handleToggleFavorite}
            />

            <FarmStorySection onAddBox={handleAdd} />

            <ImpactSection />

            <QuerySection />
          </main>

          <FooterSection />

          <CartDrawer
            open={cartOpen}
            onOpenChange={setCartOpen}
            entries={cartEntries}
            onAdd={handleAdd}
            onDecrement={handleDecrement}
            onRemove={handleRemove}
            onClear={handleClear}
          />

          {/* Floating Add-to-Basket Toast */}
          <AnimatePresence>
            {toastItem && (
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.94 }}
                transition={{ duration: 0.25 }}
                role="status"
                aria-live="polite"
                className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-[#B1D9B7] bg-[#24473B] px-4 py-2.5 text-sm font-medium text-[#F9F4EE] shadow-xl"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D6E8AC] text-[#1E352D]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span>
                  Added <strong>{toastItem}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="ml-1 inline-flex items-center gap-1 rounded-full bg-[#6CBC9F] px-2.5 py-1 text-xs font-bold text-[#172C25] hover:bg-[#D6E8AC] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="h-3 w-3" />
                  View
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </TooltipProvider>
    </MotionConfig>
  );
}

export default App;
