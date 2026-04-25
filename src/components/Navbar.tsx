"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const navLinks = [
  { label: "FLAVORS", href: "#flavors" },
  { label: "ENERGY", href: "#energy" },
  { label: "ORDER", href: "#order" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-black/20 backdrop-blur-xl" : "bg-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          <motion.a
            href="#"
            className="font-display text-[28px] md:text-[32px] tracking-[0.1em] text-white"
            whileHover={{ scale: 1.04 }}
          >
            SURGE
          </motion.a>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="font-body text-[10px] tracking-[0.2em] text-white/65 hover:text-white transition-colors uppercase"
                whileHover={{ y: -1 }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#order"
              className="font-body text-[10px] tracking-[0.15em] px-6 py-2.5 bg-black text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 uppercase"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ORDER NOW
            </motion.a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 z-50"
            aria-label="Toggle menu"
          >
            <motion.span className="block w-6 h-[2px] bg-white origin-center" animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 5 : 0 }} />
            <motion.span className="block w-6 h-[2px] bg-white" animate={{ opacity: mobileOpen ? 0 : 1 }} />
            <motion.span className="block w-6 h-[2px] bg-white origin-center" animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -5 : 0 }} />
          </button>
        </div>
      </div>

      <motion.div
        className="md:hidden absolute top-full left-0 right-0 bg-black/80 backdrop-blur-xl"
        initial={false}
        animate={{ height: mobileOpen ? "auto" : 0, opacity: mobileOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ overflow: "hidden" }}
      >
        <div className="px-6 py-8 flex flex-col gap-6">
          {navLinks.map((link, i) => (
            <motion.a key={link.label} href={link.href} className="font-body text-sm tracking-[0.2em] text-white/80 uppercase" initial={{ x: -20, opacity: 0 }} animate={mobileOpen ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }} transition={{ delay: i * 0.1 }} onClick={() => setMobileOpen(false)}>{link.label}</motion.a>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
}
