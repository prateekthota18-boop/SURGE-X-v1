"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Flavor } from "@/lib/constants";
import CSSCan from "./CSSCan";
interface FlavorSectionProps {
  flavor: Flavor;
  index: number;
  isReversed: boolean;
}

export default function FlavorSection({ flavor, index, isReversed }: FlavorSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const canY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const canR = useTransform(scrollYProgress, [0, 0.5, 1], [isReversed ? -6 : 6, 0, isReversed ? 6 : -6]);
  const textY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const op = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden" style={{ backgroundColor: flavor.bg }} id={flavor.id}>
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <motion.span className="font-display text-[28vw] md:text-[20vw] leading-none tracking-[0.06em] whitespace-nowrap select-none" style={{ color: flavor.bgLight, y: textY }}>{flavor.name}</motion.span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full py-20 md:py-0">
        <div className={`flex flex-col ${isReversed ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-10 md:gap-20`}>
          {/* CSS Can */}
          <motion.div className="flex-1 flex justify-center" style={{ y: canY, rotate: canR }}>
            <div className="flex items-center justify-center" style={{ background: 'transparent', backgroundColor: 'transparent' }}>
              <CSSCan flavor={flavor.id} />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div className="flex-1 flex flex-col gap-5" style={{ opacity: op }}>
            <motion.span className="font-display text-[100px] md:text-[140px] leading-none select-none" style={{ color: flavor.bgLight }} initial={{ x: isReversed ? 60 : -60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1 }}>0{index + 1}</motion.span>

            <motion.div className="flex items-center gap-3" initial={{ x: isReversed ? 30 : -30, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <div className="w-8 h-[1px] bg-white/40" />
              <span className="font-body text-[9px] tracking-[0.4em] text-white/60 uppercase">{flavor.tagline}</span>
            </motion.div>

            <motion.h2 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-[0.04em] text-white" initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, delay: 0.3 }}>{flavor.name}</motion.h2>

            <motion.p className="text-[13px] md:text-[14px] text-white/65 max-w-sm leading-[1.8]" style={{ fontFamily: "system-ui, sans-serif" }} initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: 0.5 }}>{flavor.description}</motion.p>

            <motion.div className="flex gap-8 mt-2" initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: 0.6 }}>
              <div className="flex flex-col">
                <span className="font-display text-3xl md:text-4xl text-white">{flavor.caffeine}</span>
                <span className="font-body text-[8px] tracking-[0.25em] text-white/40 mt-1">CAFFEINE</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-3xl md:text-4xl text-white">{flavor.sugar}</span>
                <span className="font-body text-[8px] tracking-[0.25em] text-white/40 mt-1">SUGAR</span>
              </div>
            </motion.div>

            <motion.div className="mt-4" initial={{ y: 15, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: 0.7 }}>
              <motion.a href="#order" className="inline-block font-body text-[10px] tracking-[0.2em] px-8 py-3.5 rounded-full bg-black text-white hover:bg-white hover:text-black transition-all duration-300 uppercase" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>GET {flavor.name}</motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
