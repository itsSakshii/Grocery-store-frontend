import { useState } from "react";
import { ArrowRight, Check, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-10 border-t border-[#CEDAB2] bg-[#24473B] text-[#F9F4EE]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top Newsletter Banner */}
        <div className="grid items-center gap-8 rounded-[2rem] border border-[#69A28F]/40 bg-[#69A28F]/25 p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D6E8AC] px-3 py-1 text-xs font-bold text-[#1E352D]">
              15% Off First Crate • Use EMERALD15
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
              Get dawn harvest alerts & seasonal recipes
            </h2>
            <p className="mt-1.5 text-sm text-[#B1D9B7]">
              Weekly notes when heirloom strawberries, fresh figs, or small-batch
              wildflower honey arrive.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col gap-3 sm:flex-row lg:col-span-5"
          >
            {subscribed ? (
              <div className="flex w-full items-center gap-2 rounded-full bg-[#B1D9B7] px-5 py-3 text-sm font-semibold text-[#1E352D]">
                <Check className="h-4 w-4" />
                Welcome to the Emerald Isle table!
              </div>
            ) : (
              <>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-label="Email address for harvest alerts"
                  className="bg-[#FFFDF9] text-[#1E352D]"
                />
                <Button
                  type="submit"
                  variant="moss"
                  size="lg"
                  className="shrink-0"
                >
                  Join
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </>
            )}
          </form>
        </div>

        {/* Footer Links */}
        <div className="mt-12 grid gap-8 border-t border-[#69A28F]/30 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6CBC9F] text-[#172C25]">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="font-script text-2xl font-bold text-[#F9F4EE]">
                Emerald Isle
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#CEDAB2]">
              Neighborhood botanical grocery delivering dawn-picked organic
              produce, heritage bread, and zero-waste staples.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D6E8AC]">
              Aisles
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#CEDAB2]">
              <li>
                <a href="#aisle" className="hover:text-[#FFFDF9]">
                  Organic Produce
                </a>
              </li>
              <li>
                <a href="#aisle" className="hover:text-[#FFFDF9]">
                  Artisan Bakery
                </a>
              </li>
              <li>
                <a href="#aisle" className="hover:text-[#FFFDF9]">
                  Cold-Pressed &amp; Dairy
                </a>
              </li>
              <li>
                <a href="#aisle" className="hover:text-[#FFFDF9]">
                  Botanical Pantry
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D6E8AC]">
              Our Standards
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#CEDAB2]">
              <li>
                <a href="#story" className="hover:text-[#FFFDF9]">
                  18 Partner Valley Farms
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-[#FFFDF9]">
                  Circular Glass &amp; Crates
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#FFFDF9]">
                  4°C Cold-Chain Promise
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D6E8AC]">
              Delivery Hours
            </h3>
            <p className="mt-3 text-sm text-[#CEDAB2]">
              Daily 06:30 AM – 10:30 PM
            </p>
            <p className="mt-1 text-xs text-[#B1D9B7]">
              Avg. arrival: 25 minutes by electric cargo bike
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#69A28F]/30 pt-6 text-xs text-[#B1D9B7] sm:flex-row">
          <span>© {new Date().getFullYear()} Emerald Isle Market. All rights reserved.</span>
          <span>Palette: Off-White • Winter Fern • Submerged • Frosted Teal • Sage Leaf • Silver Moss</span>
        </div>
      </div>
    </footer>
  );
}
