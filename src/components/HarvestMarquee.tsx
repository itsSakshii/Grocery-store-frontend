import { useState } from "react";
import { Pause, Play, Sprout } from "lucide-react";
import { MARQUEE_HIGHLIGHTS } from "@/data/groceries";

export function HarvestMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Freshness guarantees"
      className="relative border-y border-[#CEDAB2] bg-[#69A28F] py-3 text-[#FFFDF9]"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        {/* Visible WCAG 2.2.2 Pause / Play mechanism */}
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? "Play harvest ticker" : "Pause harvest ticker"}
          className="z-10 inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[#FFFDF9]/35 bg-[#24473B]/75 px-3 text-xs font-semibold text-[#FFFDF9] transition-colors hover:bg-[#24473B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6E8AC] cursor-pointer"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3 fill-current" />
              <span className="hidden sm:inline">Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3 fill-current" />
              <span className="hidden sm:inline">Pause</span>
            </>
          )}
        </button>

        {/* Scrolling Track */}
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div
            className="marquee-track items-center gap-8"
            data-paused={paused}
          >
            {[...MARQUEE_HIGHLIGHTS, ...MARQUEE_HIGHLIGHTS].map((text, idx) => (
              <div
                key={`${text}-${idx}`}
                className="flex shrink-0 items-center gap-3 text-sm font-medium tracking-wide"
              >
                <Sprout className="h-4 w-4 text-[#D6E8AC]" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
