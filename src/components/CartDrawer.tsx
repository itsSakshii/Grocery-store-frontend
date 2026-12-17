import { useState } from "react";
import { CheckCircle2, Minus, Plus, ShoppingBag, Sparkles, Trash2, Truck } from "lucide-react";
import { motion } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CartEntry, GroceryItem } from "@/types/store";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entries: CartEntry[];
  onAdd: (item: GroceryItem) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

const FREE_DELIVERY_THRESHOLD = 35;

export function CartDrawer({
  open,
  onOpenChange,
  entries,
  onAdd,
  onDecrement,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = entries.reduce(
    (sum, e) => sum + e.item.price * e.quantity,
    0
  );
  const discount = promoApplied ? subtotal * 0.15 : 0;
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : 3.9;
  const total = Math.max(0, subtotal - discount + deliveryFee);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === "EMERALD15") {
      setPromoApplied(true);
    }
  };

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClear();
      setPromoApplied(false);
      setPromoInput("");
    }, 500);
  };

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (!next) setOrderPlaced(false);
        onOpenChange(next);
      }}
    >
      <SheetContent>
        <SheetHeader className="border-b border-[#CEDAB2]/80 pb-4">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#69A28F]" />
            Your Harvest Basket
          </SheetTitle>
          <SheetDescription>
            Insulated 4°C crate • 25-min electric neighborhood drop
          </SheetDescription>
        </SheetHeader>

        {orderPlaced ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-1 flex-col items-center justify-center text-center px-4"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#B1D9B7] text-[#1E352D]">
              <CheckCircle2 className="h-9 w-9" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold text-[#1E352D]">
              Harvest Crate Reserved!
            </h3>
            <p className="mt-2 text-sm text-[#4A685C]">
              Our morning packers are gathering your items. Your electric
              courier will arrive in ~25 minutes.
            </p>
            <Button
              className="mt-6"
              onClick={() => {
                setOrderPlaced(false);
                onOpenChange(false);
              }}
            >
              Continue Browsing
            </Button>
          </motion.div>
        ) : entries.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center px-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#CEDAB2]/45 text-[#24473B]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-[#1E352D]">
              Your basket is empty
            </h3>
            <p className="mt-1.5 text-sm text-[#4A685C]">
              Add morning-picked produce, warm sourdough, or cold-pressed
              elixirs to get started.
            </p>
            <Button
              variant="submerged"
              className="mt-6"
              onClick={() => onOpenChange(false)}
            >
              Browse Fresh Aisle
            </Button>
          </div>
        ) : (
          <>
            {/* Free delivery bar */}
            <div className="mt-4 rounded-2xl border border-[#B1D9B7] bg-[#B1D9B7]/25 p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#1E352D]">
                <span className="flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-[#69A28F]" />
                  {remaining === 0
                    ? "Free eco-delivery unlocked!"
                    : `Add $${remaining.toFixed(2)} for free eco-delivery`}
                </span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#FFFDF9]">
                <div
                  className="h-full rounded-full bg-[#6CBC9F] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
              {entries.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-2xl border border-[#CEDAB2]/80 bg-[#FFFDF9] p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate font-display text-sm font-semibold text-[#1E352D]">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#4A685C]">
                      ${item.price.toFixed(2)} • {item.unit}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center gap-1 rounded-full border border-[#CEDAB2] bg-[#F9F4EE] px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => onDecrement(item.id)}
                          aria-label={`Decrease ${item.name}`}
                          className="p-1 text-[#24473B] hover:text-[#69A28F] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAdd(item)}
                          aria-label={`Increase ${item.name}`}
                          className="p-1 text-[#24473B] hover:text-[#69A28F] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#6B847A] hover:text-[#24473B] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right font-display text-sm font-bold text-[#1E352D]">
                    ${(item.price * quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Promo + Summary */}
            <div className="mt-4 space-y-3 border-t border-[#CEDAB2] pt-4">
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <Input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Try code EMERALD15"
                  aria-label="Promo code"
                  className="h-9 text-xs"
                />
                <Button
                  type="submit"
                  size="sm"
                  variant="moss"
                  disabled={promoApplied}
                >
                  {promoApplied ? "Applied" : "Apply"}
                </Button>
              </form>

              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#4A685C]">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between font-medium text-[#24473B]">
                    <span className="flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5 text-[#6CBC9F]" />
                      EMERALD15 (15% off)
                    </span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#4A685C]">
                  <span>Electric Delivery</span>
                  <span>
                    {deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#CEDAB2]/60 pt-2 font-display text-lg font-bold text-[#1E352D]">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={handleCheckout}
              >
                Place Harvest Order • ${total.toFixed(2)}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
