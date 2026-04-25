"use client";

import { motion } from "framer-motion";
import { FLAVORS } from "@/lib/constants";
import CSSCan from "./CSSCan";
export default function OrderSection() {
  return (
    <section className="relative min-h-screen py-32 overflow-hidden bg-[#0a0a0a] flex items-center" id="order">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[200px] opacity-[0.08]" style={{ background: FLAVORS[0].bg }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <motion.div className="text-center mb-16 md:mb-24" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <span className="font-body text-[9px] tracking-[0.5em] text-white/35 block mb-4 uppercase">CHOOSE YOUR WEAPON</span>
          <h2 className="font-display text-6xl md:text-8xl lg:text-[10rem] tracking-[0.05em] text-white leading-[0.9]">ORDER<br />YOUR SURGE</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {FLAVORS.map((flavor, i) => (
            <motion.div key={flavor.id} className="group flex flex-col items-center gap-4 p-5 md:p-6 rounded-3xl border border-white/[0.06] transition-all duration-500 cursor-pointer overflow-hidden relative" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay: i * 0.1 }} whileHover={{ y: -10 }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" style={{ background: `linear-gradient(180deg, ${flavor.bg}15, transparent 60%)` }} />

              <div className="relative z-10 w-[80px] md:w-[100px] group-hover:scale-105 transition-transform duration-500" style={{ background: 'transparent', backgroundColor: 'transparent' }}>
                <CSSCan flavor={flavor.id} />
              </div>

              <div className="relative z-10 text-center">
                <h3 className="font-display text-base md:text-lg tracking-[0.04em]" style={{ color: flavor.bg }}>{flavor.name}</h3>
                <p className="font-body text-[8px] text-white/30 tracking-[0.2em] mt-0.5">{flavor.caffeine} CAFFEINE</p>
              </div>

              <div className="relative z-10 text-center">
                <span className="font-display text-2xl text-white">$3.99</span>
              </div>

              <motion.button className="relative z-10 w-full font-body text-[9px] tracking-[0.2em] py-2.5 rounded-full text-white transition-all duration-300 uppercase" style={{ backgroundColor: flavor.bg }} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }}>ADD TO CART</motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div className="mt-16 md:mt-24 text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }}>
          <p className="text-[13px] text-white/40 mb-6 tracking-[0.1em]" style={{ fontFamily: "system-ui, sans-serif" }}>GET ALL 4 FLAVORS — THE SURGE VARIETY PACK</p>
          <motion.a href="#" className="inline-block font-body text-[11px] tracking-[0.2em] px-14 py-4 rounded-full text-white uppercase" style={{ backgroundColor: FLAVORS[0].bg }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>VARIETY PACK — $12.99</motion.a>
        </motion.div>
      </div>
    </section>
  );
}
