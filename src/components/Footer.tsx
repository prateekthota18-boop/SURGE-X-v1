"use client";

import { motion } from "framer-motion";
import { FLAVORS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="relative py-20 overflow-hidden bg-[#0a0a0a] border-t border-white/[0.05]">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20 mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h3 className="font-display text-5xl tracking-[0.06em] text-white mb-4">SURGE</h3>
            <p className="text-[13px] text-white/30 leading-relaxed max-w-xs" style={{ fontFamily: "system-ui, sans-serif" }}>Bold flavors. Maximum energy. Zero compromise. SURGE is not for the faint of heart.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
            <h4 className="font-body text-[9px] tracking-[0.3em] text-white/35 mb-6 uppercase">EXPLORE</h4>
            <ul className="space-y-3">
              {["FLAVORS", "INGREDIENTS", "FIND A STORE", "MERCH"].map((item) => (
                <li key={item}><a href="#" className="text-[13px] text-white/45 hover:text-white transition-colors tracking-wider" style={{ fontFamily: "system-ui, sans-serif" }}>{item}</a></li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
            <h4 className="font-body text-[9px] tracking-[0.3em] text-white/35 mb-6 uppercase">FOLLOW THE SURGE</h4>
            <div className="flex gap-3">
              {["IG", "TW", "TK", "YT"].map((s) => (
                <motion.a key={s} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center font-body text-[9px] tracking-wider text-white/35 hover:text-white hover:border-white/30 transition-all duration-300" whileHover={{ scale: 1.1, y: -2 }}>{s}</motion.a>
              ))}
            </div>
          </motion.div>
        </div>
        <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/15 tracking-wider" style={{ fontFamily: "system-ui, sans-serif" }}>© 2026 SURGE ENERGY. ALL RIGHTS RESERVED.</p>
          <p className="text-[11px] text-white/15 tracking-wider" style={{ fontFamily: "system-ui, sans-serif" }}>NOT RECOMMENDED FOR CHILDREN.</p>
        </div>
      </div>
    </footer>
  );
}
