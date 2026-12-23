"use client";

import { motion } from "framer-motion";
import { ChevronDown, Heart, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#fde8ee] via-[#fff6f8] to-cream paper-grain px-6 pt-16 pb-20">
      {/* soft blobs */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-rose/15 blur-3xl" aria-hidden="true" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-lavender/40 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-peach/40 blur-3xl" aria-hidden="true" />

      {/* decorative floating bits */}
      <div className="absolute top-24 left-[8%] text-rose/25 text-5xl font-script animate-gentle-bob select-none" aria-hidden="true">♪</div>
      <div className="absolute top-40 right-[10%] text-lavender-deep/30 text-4xl animate-gentle-bob select-none" style={{ animationDelay: "1s" }} aria-hidden="true">♡</div>
      <div className="absolute bottom-32 left-[12%] text-rose/20 text-4xl animate-gentle-bob select-none" style={{ animationDelay: "0.6s" }} aria-hidden="true">✦</div>
      <div className="absolute bottom-40 right-[14%] text-peach/60 text-5xl animate-gentle-bob select-none" style={{ animationDelay: "1.4s" }} aria-hidden="true">♪</div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-5 py-2.5 border border-pink-100 shadow-sm mb-8"
        >
          <Sparkles size={16} className="text-rose" />
          <span className="text-sm font-semibold tracking-wide text-ink-soft">
            {siteConfig.hero.tagline}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-script text-3xl sm:text-4xl md:text-5xl text-rose-deep mb-4"
        >
          To my favourite girl,
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ink leading-[1.05] tracking-tight mb-6"
        >
          Happy Anniversary,{" "}
          <span className="relative inline-block text-rose-deep">
            {siteConfig.toName}
            <svg
              className="absolute -bottom-2 left-0 w-full h-3 text-rose/30"
              viewBox="0 0 200 12"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 8 C 30 2, 50 12, 80 7 S 140 2, 198 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="text-rose">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-lg sm:text-xl md:text-2xl text-ink-soft max-w-2xl mx-auto leading-relaxed mb-4"
        >
          {siteConfig.hero.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-script text-2xl sm:text-3xl text-rose-deep/80 mb-10"
        >
          {siteConfig.hero.dateLine}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#gallery" className="btn-primary text-base">
            <Heart size={18} className="fill-white/90" />
            See her dance
          </a>
          <a href="#letter" className="btn-soft text-base">
            Read my letter
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-14 flex flex-col items-center gap-2 text-ink-soft/60"
        >
          <span className="text-xs tracking-[0.25em] uppercase font-semibold">Scroll down</span>
          <motion.a
            href="#gallery"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            aria-label="Scroll to gallery"
            className="text-rose-deep/60 hover:text-rose-deep transition-colors"
          >
            <ChevronDown size={28} />
          </motion.a>
        </motion.div>
      </div>

      {/* bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block">
          <path d="M0 90V40C120 10 240 0 360 10C480 20 600 60 720 65C840 70 960 40 1080 25C1200 10 1320 15 1440 35V90H0Z" fill="#fffaf7"/>
        </svg>
      </div>
    </section>
  );
}
