"use client";

import { motion } from "framer-motion";
import { FLAVORS } from "@/lib/constants";

export default function EnergySection() {
  const features = [
    { icon: "⚡", title: "MAXIMUM VOLTAGE", desc: "200mg+ of clean caffeine per can. No crash. No jitters.", stat: "200mg+", label: "CAFFEINE" },
    { icon: "🧊", title: "ZERO SUGAR", desc: "Every flavor at 0g sugar. We don't need sweetness to hit hard.", stat: "0g", label: "SUGAR" },
    { icon: "🔋", title: "B-VITAMIN STACK", desc: "Full B-complex stack for mental clarity and metabolic fire.", stat: "300%", label: "B-VITAMINS" },
    { icon: "💪", title: "TAURINE LOADED", desc: "1000mg taurine per can. Your muscles will thank you.", stat: "1000mg", label: "TAURINE" },
  ];

  return (
    <section className="relative min-h-screen py-32 overflow-hidden bg-[#111]" id="energy">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[180px] opacity-[0.12]" style={{ background: FLAVORS[0].bg }} />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-[150px] opacity-[0.12]" style={{ background: FLAVORS[3].bg }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div className="text-center mb-20 md:mb-28">
          <motion.span className="font-body text-[9px] tracking-[0.5em] text-white/35 block mb-4 uppercase" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>WHAT&apos;S INSIDE</motion.span>
          <motion.h2 className="font-display text-6xl md:text-8xl lg:text-[10rem] tracking-[0.05em] text-white leading-[0.9]" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}>RAW<br />ENERGY</motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
          {features.map((f, i) => (
            <motion.div key={f.title} className="group p-8 md:p-10 rounded-3xl border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.06] transition-colors duration-500 overflow-hidden" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay: i * 0.1 }} whileHover={{ y: -5 }} style={{ marginTop: i % 2 !== 0 ? "40px" : "0" }}>
              <span className="text-3xl mb-5 block">{f.icon}</span>
              <div className="flex items-baseline gap-3 mb-3">
                <span className="font-display text-4xl md:text-5xl" style={{ color: FLAVORS[i].bg }}>{f.stat}</span>
                <span className="font-body text-[8px] tracking-[0.3em] text-white/30">{f.label}</span>
              </div>
              <h3 className="font-display text-xl md:text-2xl tracking-[0.04em] text-white mb-2">{f.title}</h3>
              <p className="text-[13px] text-white/40 leading-relaxed" style={{ fontFamily: "system-ui, sans-serif" }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
