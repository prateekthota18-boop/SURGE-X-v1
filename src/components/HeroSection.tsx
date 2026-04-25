"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { FLAVORS } from "@/lib/constants";
import CSSCan from "./CSSCan";
/* ── Lightning bolt SVG ── */
function LightningBolt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M24 2L8 34H18L14 78L36 38H24L30 2H24Z"
        fill="rgba(255,255,255,0.85)"
        stroke="rgba(255,255,255,0.95)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Floating parallax lightning ── */
function FloatingLightning({
  x,
  y,
  size,
  delay,
  mouseX,
  mouseY,
  factor,
  rotate,
}: {
  x: string;
  y: string;
  size: number;
  delay: number;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  factor: number;
  rotate: number;
}) {
  const px = useTransform(mouseX, [-0.5, 0.5], [-35 * factor, 35 * factor]);
  const py = useTransform(mouseY, [-0.5, 0.5], [-20 * factor, 20 * factor]);
  const sx = useSpring(px, { damping: 25, stiffness: 80 });
  const sy = useSpring(py, { damping: 25, stiffness: 80 });

  return (
    <motion.div
      className="absolute pointer-events-none z-[5] lightning-float"
      style={{ left: x, top: y, x: sx, y: sy, rotate }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.1, 0.9] }}
      transition={{ duration: 5, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <LightningBolt className={`w-[${size}px] h-auto`} />
      <svg width={size} height={size * 2} viewBox="0 0 40 80" fill="none">
        <path
          d="M24 2L8 34H18L14 78L36 38H24L30 2H24Z"
          fill="rgba(255,255,255,0.7)"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

/* ── Rotating circular badge ── */
function RotatingBadge() {
  const text = "PURE & HONEST • ZERO SUGAR • MAX ENERGY • ";
  return (
    <div className="relative w-[100px] h-[100px] md:w-[120px] md:h-[120px] spin-slow">
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <path
            id="circlePath"
            d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
        />
        <text
          fill="rgba(255,255,255,0.8)"
          fontSize="8.5"
          fontFamily="var(--font-body)"
          letterSpacing="3"
        >
          <textPath href="#circlePath">{text}</textPath>
        </text>
      </svg>
      {/* Center star */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white/80 text-lg">⚡</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════ */
export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
      const raw = (e.clientX - rect.left) / rect.width;
      const idx = Math.min(Math.floor(raw * FLAVORS.length), FLAVORS.length - 1);
      setActiveIndex(idx);
    },
    [mouseX, mouseY]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove);
    return () => el.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    if (!isMobile) return;
    const iv = setInterval(() => setActiveIndex((p) => (p + 1) % FLAVORS.length), 3000);
    return () => clearInterval(iv);
  }, [isMobile]);

  // Can transforms
  const rotY = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);
  const rotXv = useTransform(mouseY, [-0.5, 0.5], [8, -8]);
  const sRY = useSpring(rotY, { damping: 20, stiffness: 120 });
  const sRX = useSpring(rotXv, { damping: 20, stiffness: 120 });

  const flavor = FLAVORS[activeIndex];

  const heroBgColors: Record<string, string> = {
    mango: "#F07A00",
    berry: "#7B2FBE",
    citrus: "#4CAF00",
    mint: "#00897B",
  };

  const bolts = [
    { x: "6%", y: "15%", sz: 28, d: 0, f: 2.5, r: -15 },
    { x: "90%", y: "10%", sz: 22, d: 0.5, f: 1.8, r: 20 },
    { x: "4%", y: "70%", sz: 20, d: 1.2, f: 3, r: -25 },
    { x: "88%", y: "72%", sz: 26, d: 1.8, f: 2.2, r: 10 },
    { x: "75%", y: "35%", sz: 18, d: 0.8, f: 1.4, r: 30 },
    { x: "20%", y: "45%", sz: 16, d: 2.2, f: 1.6, r: -10 },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden cursor-crosshair"
      id="hero"
    >
      {/* ── FLAT SOLID BACKGROUND ── */}
      <motion.div
        className="absolute inset-0 z-0"
        animate={{ backgroundColor: heroBgColors[flavor.id] || flavor.bg }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />

      {/* ── WATERMARK TEXT — behind can ── */}
      <div className="absolute inset-0 z-[1] flex items-center justify-center overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.span
            key={flavor.id}
            className="font-display text-[25vw] md:text-[22vw] leading-none tracking-[0.06em] whitespace-nowrap select-none"
            style={{ color: flavor.bgLight }}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.04, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {flavor.name}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* ── Lightning bolts ── */}
      {bolts.map((b, i) => (
        <FloatingLightning
          key={i}
          x={b.x}
          y={b.y}
          size={b.sz}
          delay={b.d}
          mouseX={mouseX}
          mouseY={mouseY}
          factor={b.f}
          rotate={b.r}
        />
      ))}

      {/* ── LEFT SIDE: descriptor text ── */}
      <motion.div
        className="absolute left-6 md:left-12 lg:left-20 top-1/2 -translate-y-1/2 z-10 max-w-[200px] md:max-w-[260px]"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={flavor.id + "-desc"}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <p className="font-body text-[10px] md:text-[11px] tracking-[0.2em] text-white/60 leading-relaxed uppercase">
              {flavor.tagline}
            </p>
            <div className="w-8 h-[1px] bg-white/30 my-3" />
            <p className="text-[12px] md:text-[13px] text-white/80 leading-[1.7] font-light" style={{ fontFamily: "system-ui, sans-serif" }}>
              {flavor.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* ── CENTER: Headline + Can ── */}
      <div className="relative z-10 flex flex-col items-center -mt-4">
        {/* Top line */}
        <motion.h1
          className="font-display text-[15vw] md:text-[13vw] lg:text-[11vw] leading-[0.85] tracking-[0.05em] text-white text-center select-none"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.23, 0.86, 0.39, 0.96] }}
        >
          FUEL YOUR
        </motion.h1>

        {/* Floating CSS Can — scaled to fit viewport */}
        <motion.div
          className="relative my-4 md:my-6 flex items-center justify-center"
          style={{ rotateY: sRY, rotateX: sRX, perspective: 800 }}
          initial={{ opacity: 0, scale: 0.4, y: 80 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.25, ease: [0.23, 0.86, 0.39, 0.96] }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={flavor.id + "-can"}
              initial={{ opacity: 0, rotateY: -15 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 15 }}
              transition={{ duration: 0.4 }}
              style={{ background: 'transparent', backgroundColor: 'transparent' }}
            >
              <CSSCan flavor={flavor.id} />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Bottom line */}
        <motion.h1
          className="font-display text-[15vw] md:text-[13vw] lg:text-[11vw] leading-[0.85] tracking-[0.05em] text-white text-center select-none"
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.23, 0.86, 0.39, 0.96] }}
        >
          SURGE
        </motion.h1>
      </div>

      {/* ── BOTTOM RIGHT: Feature callouts ── */}
      <motion.div
        className="absolute right-6 md:right-12 lg:right-20 bottom-16 md:bottom-20 z-10 flex flex-col items-end gap-3"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={flavor.id + "-stats"}
            className="flex flex-col items-end gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex items-center gap-2">
              <span className="font-display text-[28px] md:text-[36px] text-white">{flavor.caffeine}</span>
              <span className="font-body text-[9px] md:text-[10px] tracking-[0.25em] text-white/50">CAFFEINE</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display text-[28px] md:text-[36px] text-white">{flavor.sugar}</span>
              <span className="font-body text-[9px] md:text-[10px] tracking-[0.25em] text-white/50">SUGAR</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* ── Rotating badge — top right ── */}
      <motion.div
        className="absolute top-24 md:top-28 right-6 md:right-12 lg:right-20 z-10"
        initial={{ opacity: 0, scale: 0, rotate: -90 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <RotatingBadge />
      </motion.div>

      {/* ── Flavor dots — bottom center ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        {FLAVORS.map((f, i) => (
          <motion.button
            key={f.id}
            className="w-3 h-3 rounded-full border-2 transition-all duration-300"
            style={{
              borderColor: i === activeIndex ? "#fff" : "rgba(255,255,255,0.35)",
              backgroundColor: i === activeIndex ? "#fff" : "transparent",
            }}
            whileHover={{ scale: 1.4 }}
            onClick={() => setActiveIndex(i)}
            aria-label={`Select ${f.name}`}
          />
        ))}
      </motion.div>
    </section>
  );
}
