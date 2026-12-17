import { useEffect, useRef, useState } from "react";
import { ArrowRight, Leaf, Wheat } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface SplashScreenProps {
  onEnter: () => void;
}

interface Grain {
  kind: "rice" | "wheat";
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  len: number;
  wid: number;
  floorY: number;
  bounces: number;
  age: number;
  maxAge: number;
  shade: number;
}

export function SplashScreen({ onEnter }: SplashScreenProps) {
  const [autoEnterPaused, setAutoEnterPaused] = useState(false);
  const [pourPulse, setPourPulse] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<((count: number) => void) | null>(null);

  // Auto-advance timer (pauses if user interacts or hovers)
  useEffect(() => {
    if (autoEnterPaused) return;
    const timer = window.setTimeout(() => {
      onEnter();
    }, 6200);
    return () => window.clearTimeout(timer);
  }, [autoEnterPaused, onEnter]);

  // 60fps Realistic Physics Grain Pour Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animId = 0;
    let lastTime = performance.now();
    let emitAccumulator = 0;
    const grains: Grain[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const spawnGrain = (kind: "rice" | "wheat") => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || 420;
      const h = rect.height || 420;

      // Exact sack lip positions matching sacks-cutout.png
      const startX =
        kind === "rice"
          ? w * (0.23 + Math.random() * 0.13)
          : w * (0.58 + Math.random() * 0.14);
      const startY =
        kind === "rice"
          ? h * (0.48 + Math.random() * 0.08)
          : h * (0.44 + Math.random() * 0.08);

      const spreadDir = kind === "rice" ? -0.35 + Math.random() * 0.9 : -0.55 + Math.random() * 0.9;

      grains.push({
        kind,
        x: startX,
        y: startY,
        vx: spreadDir * (35 + Math.random() * 55),
        vy: 15 + Math.random() * 45,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 8,
        len: kind === "rice" ? 7.5 + Math.random() * 2.5 : 6.2 + Math.random() * 2.0,
        wid: kind === "rice" ? 2.1 + Math.random() * 0.5 : 3.3 + Math.random() * 0.7,
        floorY: h * (0.71 + Math.random() * 0.15),
        bounces: 0,
        age: 0,
        maxAge: 2.6 + Math.random() * 1.1,
        shade: Math.random(),
      });
    };

    const triggerBurst = (count: number) => {
      for (let i = 0; i < count; i++) {
        spawnGrain(i % 2 === 0 ? "rice" : "wheat");
      }
    };
    burstRef.current = triggerBurst;

    // Initial pouring burst right as splash opens
    if (!prefersReduced) {
      triggerBurst(36);
    }

    const drawGrain = (g: Grain) => {
      const fadeOut =
        g.age > g.maxAge - 0.55
          ? Math.max(0, (g.maxAge - g.age) / 0.55)
          : Math.min(1, g.age / 0.12);
      if (fadeOut <= 0.01) return;

      ctx.save();
      ctx.globalAlpha = fadeOut;
      ctx.translate(g.x, g.y);
      ctx.rotate(g.angle);

      // Soft natural shadow underneath falling/resting grain
      ctx.fillStyle = "rgba(48, 36, 18, 0.22)";
      ctx.beginPath();
      ctx.ellipse(1.2, 2.0, g.len * 0.5, g.wid * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();

      if (g.kind === "rice") {
        // Slender pearlescent basmati grain
        const grad = ctx.createLinearGradient(-g.len * 0.5, -g.wid * 0.5, g.len * 0.5, g.wid * 0.5);
        grad.addColorStop(0, "#FFFFFF");
        grad.addColorStop(0.55, g.shade > 0.5 ? "#F8F3E8" : "#F3ECDD");
        grad.addColorStop(1, "#DDD2BD");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(0, 0, g.len * 0.52, g.wid * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Plump golden wheat berry with center crease
        const grad = ctx.createRadialGradient(-g.len * 0.15, -g.wid * 0.18, 0.4, 0, 0, g.len * 0.6);
        grad.addColorStop(0, "#F2D283");
        grad.addColorStop(0.55, g.shade > 0.5 ? "#CF9E43" : "#C28E34");
        grad.addColorStop(1, "#8A5F1C");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(0, 0, g.len * 0.5, g.wid * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(92, 60, 14, 0.55)";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(-g.len * 0.34, 0);
        ctx.lineTo(g.len * 0.34, 0);
        ctx.stroke();
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      if (!prefersReduced) {
        emitAccumulator += dt;
        // Continuous natural trickle (~28 grains/sec)
        while (emitAccumulator >= 0.036) {
          emitAccumulator -= 0.036;
          if (grains.length < 140) {
            spawnGrain(Math.random() < 0.5 ? "rice" : "wheat");
          }
        }
      }

      for (let i = grains.length - 1; i >= 0; i--) {
        const g = grains[i];
        g.age += dt;
        if (g.age >= g.maxAge) {
          grains.splice(i, 1);
          continue;
        }

        // Physics step
        if (g.y < g.floorY || g.vy < 0) {
          g.vy += 540 * dt; // gravity
          g.x += g.vx * dt;
          g.y += g.vy * dt;
          g.angle += g.vAngle * dt;
        }

        // Floor bounce & friction settle
        if (g.y >= g.floorY) {
          g.y = g.floorY;
          if (g.bounces < 2 && Math.abs(g.vy) > 35) {
            g.vy = -g.vy * (0.24 + Math.random() * 0.14);
            g.vx *= 0.65;
            g.vAngle *= 0.4;
            g.bounces++;
          } else {
            g.vy = 0;
            g.vx *= 0.86;
            g.x += g.vx * dt;
            g.vAngle = 0;
          }
        }

        drawGrain(g);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleSackClick = () => {
    setAutoEnterPaused(true);
    setPourPulse((p) => p + 1);
    burstRef.current?.(36);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Emerald Isle Wheat and Rice Market"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: -24,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      }}
      onMouseEnter={() => setAutoEnterPaused(true)}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-[#F9F4EE] px-4 py-6 text-[#1E352D] linen-texture"
    >
      {/* Subtle Ambient Emerald Isle Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-24 -top-24 h-80 w-80 rounded-full bg-[#B1D9B7]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-28 -right-20 h-96 w-96 rounded-full bg-[#D6E8AC]/50 blur-3xl"
      />

      {/* Skip Intro */}
      <div className="fixed right-5 top-5 z-20">
        <button
          type="button"
          onClick={onEnter}
          className="rounded-full border border-[#CEDAB2] bg-[#FFFDF9]/90 px-4 py-1.5 text-xs font-semibold text-[#24473B] backdrop-blur-sm transition-colors hover:bg-[#B1D9B7]/50 cursor-pointer"
        >
          Skip Intro
        </button>
      </div>

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        {/* Brand Logo Header */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3"
        >
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#69A28F] text-[#FFFDF9] shadow-md ring-4 ring-[#B1D9B7]/45">
            <Wheat className="h-6 w-6" />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#D6E8AC] text-[#1E352D] shadow-xs">
              <Leaf className="h-3 w-3" />
            </span>
          </div>
          <div className="text-left leading-none">
            <span className="block font-script text-4xl font-bold tracking-wide text-[#24473B]">
              Emerald Isle
            </span>
            <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.24em] text-[#69A28F]">
              Wheat, Rice &amp; Organic Market
            </span>
          </div>
        </motion.div>

        {/* Borderless Photorealistic Sack Cutout + Live Physics Grain Cascade */}
        <motion.div
          onClick={handleSackClick}
          title="Tap sacks to pour more grains"
          initial={{ opacity: 0, scale: 0.9, y: 18 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-2 w-full max-w-[400px] sm:max-w-[450px] cursor-pointer select-none"
        >
          {/* Soft floor shadow directly underneath cutout sacks (zero rectangular box) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[17%] left-1/2 h-10 w-[76%] -translate-x-1/2 rounded-full bg-[#24473B]/18 blur-xl"
          />

          {/* Cutout PNG with natural pour tilt micro-motion */}
          <motion.img
            key={pourPulse}
            src="/images/sacks-cutout.png"
            alt="Cutout of open burlap sacks pouring pearlescent basmati rice and golden heritage wheat"
            width={800}
            height={800}
            fetchPriority="high"
            initial={pourPulse === 0 ? { rotate: -1.6, y: 8 } : { rotate: 0, scale: 1 }}
            animate={{
              rotate: [0, -1.8, 0.9, 0],
              scale: [1, 1.02, 1],
              y: 0,
            }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-full h-auto object-contain drop-shadow-[0_18px_22px_rgba(45,35,18,0.16)]"
          />

          {/* Real 60fps Canvas Physics Layer Pouring Rice & Wheat Grains */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          />
        </motion.div>

        {/* Welcoming Store Words */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32 }}
          className="-mt-4 space-y-2 relative z-30"
        >
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#1E352D] sm:text-3xl">
            &ldquo;Sun-cured wheat &amp; heirloom rice, poured fresh from the harvest sack.&rdquo;
          </h1>
          <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#4A685C]">
            Aged basmati, stone-milled emmer wheat, and dawn-picked farm
            groceries — packed plastic-free and delivered in 25 minutes.
          </p>
        </motion.div>

        {/* CTA & Auto-Enter Progress */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.48 }}
          className="relative z-30 mt-5 flex flex-col items-center gap-2.5"
        >
          <Button size="lg" onClick={onEnter} className="group px-8 shadow-lg">
            Enter Emerald Isle Market
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>

          <div className="flex items-center gap-2.5 text-[11px] font-medium text-[#4A685C]">
            <span>
              {autoEnterPaused
                ? "Tap sacks to pour • Click above to enter"
                : "Opening market doors..."}
            </span>
            {!autoEnterPaused && (
              <span className="h-1.5 w-24 overflow-hidden rounded-full bg-[#CEDAB2]">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 6.0, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                  className="block h-full w-full bg-[#69A28F]"
                />
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
