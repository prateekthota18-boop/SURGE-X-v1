"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CSSCan from "./CSSCan";
import { FLAVORS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const Scrollytelling = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLDivElement>(null);
  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const scene3Ref = useRef<HTMLDivElement>(null);
  const scene4Ref = useRef<HTMLDivElement>(null);
  const scene5Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=5000", // Total scroll distance
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // --- Scene 1: IMPACT (0% - 20%) ---
      tl.set(".scene-1-dot", { scale: 0, opacity: 1 });
      tl.set(".surge-letter", { opacity: 0, y: (i) => (i % 2 === 0 ? -100 : 100) });
      tl.set(canRef.current, { y: -1000, opacity: 0 });

      tl.to(".scene-1-dot", { scale: 100, duration: 2, ease: "power4.in" });
      tl.to(containerRef.current, { backgroundColor: "#F07A00", duration: 0.1 }, "-=0.5");
      tl.to(".scene-1-dot", { opacity: 0, duration: 0.5 });
      
      tl.to(".surge-letter", { 
        opacity: 1, 
        y: 0, 
        stagger: 0.1, 
        duration: 1, 
        ease: "back.out(1.7)" 
      });
      
      tl.to(canRef.current, { 
        y: 0, 
        opacity: 1, 
        duration: 1.5, 
        ease: "bounce.out" 
      }, "-=0.5");

      // Transition to next scene
      tl.to(".surge-letter", { opacity: 0, scale: 0.5, duration: 1 }, "+=0.5");

      // --- Scene 2: FLAVOR REVEAL (20% - 40%) ---
      tl.to(canRef.current, { rotationY: 360, duration: 4, ease: "none" });
      tl.from(".flavor-name-bg", { 
        xPercent: -100, 
        opacity: 0, 
        duration: 2, 
        ease: "power2.out" 
      }, "-=4");
      
      tl.from(".liquid-wave", { 
        yPercent: 100, 
        duration: 2, 
        ease: "power1.out" 
      }, "-=4");

      tl.from(".stat-item", { 
        opacity: 0, 
        y: 50, 
        stagger: 0.5, 
        duration: 2 
      }, "-=3");

      // Transition to next scene
      tl.to([".flavor-name-bg", ".stat-item"], { opacity: 0, duration: 1 });

      // --- Scene 3: FLAVOR SWITCHER (40% - 70%) ---
      // We'll iterate through flavors. Since it's a scrubbed timeline, we divide the range.
      FLAVORS.forEach((flavor, index) => {
        if (index === 0) return; // Already orange from scene 1/2

        tl.to(containerRef.current, { backgroundColor: flavor.bg, duration: 2 });
        tl.to(".particle", { color: flavor.bgLight, duration: 0.5 }, "-=2");
        // Here we'd ideally update the can color, but since it's a prop, we'll use a CSS variable or filter
        tl.to(".can-wrapper", { "--can-color": flavor.bg, duration: 2 }, "-=2");
        
        tl.fromTo(`.flavor-text-${index}`, 
          { scale: 0, opacity: 0 }, 
          { scale: 1.5, opacity: 1, duration: 1, yoyo: true, repeat: 1 }
        );
      });

      // Drift particles upward
      tl.to(".particle", { y: -500, opacity: 0, stagger: 0.05, duration: 5 }, "-=5");

      // --- Scene 4: ENERGY EXPLOSION (70% - 85%) ---
      tl.to(containerRef.current, { 
        x: (i) => (Math.random() - 0.5) * 10, 
        repeat: 10, 
        duration: 0.1, 
        ease: "none" 
      });

      const manifestoWords = ["NO CRASH.", "NO COMPROMISE.", "JUST SURGE."];
      manifestoWords.forEach((word, index) => {
        tl.fromTo(`.manifesto-word-${index}`, 
          { opacity: 0, scale: 2 }, 
          { opacity: 1, scale: 1, duration: 1, ease: "power4.out" }
        );
      });

      // --- Scene 5: CTA (85% - 100%) ---
      tl.to(containerRef.current, { backgroundColor: "#000", duration: 2 });
      tl.to(".manifesto-word", { opacity: 0, duration: 1 }, "-=1");
      
      tl.to(canRef.current, { 
        scale: 1.2, 
        boxShadow: "0 0 50px rgba(255,255,255,0.5)", 
        duration: 2 
      });
      
      tl.from(".cta-tagline", { opacity: 0, y: 50, duration: 1 });
      tl.from(".cta-button", { scale: 0, duration: 1, ease: "back.out(1.7)" });

      // Pulse effect on can
      tl.to(canRef.current, { 
        boxShadow: "0 0 80px rgba(255,255,255,0.8)", 
        repeat: -1, 
        yoyo: true, 
        duration: 1.5 
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black font-display text-white">
      {/* Background Elements */}
      <div className="scene-1-dot absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full z-50 pointer-events-none" />
      
      <div className="liquid-wave absolute bottom-0 left-0 w-full h-[30vh] bg-black/20 backdrop-blur-md z-0 pointer-events-none transform translate-y-full" style={{ borderRadius: "100% 100% 0 0" }} />

      {/* Particles */}
      {[...Array(20)].map((_, i) => (
        <div key={i} className="particle absolute w-2 h-2 bg-white rounded-full opacity-20" 
          style={{ 
            left: `${Math.random() * 100}%`, 
            top: `${100 + Math.random() * 20}%` 
          }} 
        />
      ))}

      {/* Main Content */}
      <div className="relative flex flex-col items-center justify-center w-full h-full z-10">
        
        {/* Scene 1 Letters */}
        <div className="absolute flex gap-4 text-9xl md:text-[15rem] font-black">
          {"SURGE".split("").map((l, i) => (
            <span key={i} className="surge-letter inline-block">{l}</span>
          ))}
        </div>

        {/* Scene 2 Background Text */}
        <div className="flavor-name-bg absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none overflow-hidden">
          <span className="text-[30vw] whitespace-nowrap leading-none">MANGO BLAZE</span>
        </div>

        {/* The Can */}
        <div ref={canRef} className="can-wrapper z-20">
          <CSSCan label="MANGO" color="var(--can-color, #F07A00)" />
        </div>

        {/* Scene 2 Stats */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col gap-8 text-4xl font-bold italic">
          <div className="stat-item">200MG CAFFEINE</div>
          <div className="stat-item">0G SUGAR</div>
          <div className="stat-item">6 FLAVORS</div>
        </div>

        {/* Scene 3 Flavor Names */}
        {FLAVORS.map((f, i) => (
          <div key={f.id} className={`flavor-text-${i} absolute text-8xl md:text-[12rem] font-black opacity-0 pointer-events-none`}>
            {f.name}
          </div>
        ))}

        {/* Scene 4 Manifesto */}
        <div className="absolute flex flex-col items-center gap-4 text-7xl md:text-9xl font-black italic">
          {["NO CRASH.", "NO COMPROMISE.", "JUST SURGE."].map((word, i) => (
            <span key={i} className={`manifesto-word manifesto-word-${i} block`} style={{ color: FLAVORS[i % FLAVORS.length].bg }}>
              {word}
            </span>
          ))}
        </div>

        {/* Scene 5 CTA */}
        <div className="absolute flex flex-col items-center gap-8 text-center">
          <p className="cta-tagline text-3xl md:text-5xl tracking-widest uppercase">YOUR SURGE STARTS HERE</p>
          <button className="cta-button px-12 py-6 bg-white text-black text-4xl font-black hover:bg-[#F07A00] transition-colors duration-300 rounded-full">
            ORDER NOW
          </button>
        </div>
      </div>
    </div>
  );
};

export default Scrollytelling;
