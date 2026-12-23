"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/config";

const REPRISE_HEARTS = [
  { left: "8%", top: "18%", size: 18, delay: "0s", duration: "5s" },
  { left: "22%", top: "62%", size: 13, delay: "1.2s", duration: "6s" },
  { left: "38%", top: "12%", size: 15, delay: "0.6s", duration: "5.5s" },
  { left: "62%", top: "68%", size: 20, delay: "2s", duration: "6.2s" },
  { left: "78%", top: "20%", size: 14, delay: "0.9s", duration: "5.2s" },
  { left: "90%", top: "55%", size: 17, delay: "1.8s", duration: "6.4s" },
];

export default function ClosingSection() {
  const reduced = useReducedMotion();
  const { closing, theatreClosing } = siteConfig;

  return (
    <section className="relative py-24 sm:py-32 px-5 sm:px-8 bg-gradient-to-b from-peach/30 via-[#fff5f7] to-blush overflow-hidden">
      {/* subtle theatre reprise: parted velvet drapes & spotlight */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="theatre-velvet theatre-velvet-left absolute inset-y-0 left-0 w-8 sm:w-20 opacity-55 rounded-r-[40%]" />
        <div className="theatre-velvet theatre-velvet-right absolute inset-y-0 right-0 w-8 sm:w-20 opacity-55 rounded-l-[40%]" />
        <div className="theatre-valance absolute inset-x-0 top-0 h-10 sm:h-14 opacity-35" />
        <div
          className="theatre-spotlight absolute inset-0 opacity-50"
          style={{ animation: reduced ? "none" : undefined }}
        />
        {REPRISE_HEARTS.map((h, i) => (
          <span
            key={i}
            className={reduced ? "absolute opacity-30" : "theatre-sparkle absolute"}
            style={
              {
                left: h.left,
                top: h.top,
                fontSize: `${h.size}px`,
                color: i % 2 === 0 ? "#d46a8a" : "#c9b3e6",
                ["--duration"]: h.duration,
                ["--delay"]: h.delay,
              } as CSSProperties
            }
          >
            {i % 3 === 0 ? "✦" : "♡"}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduced ? 0.01 : 0.8 }}
          className="mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/75 backdrop-blur px-5 py-2 border border-pink-100 shadow-sm mb-6">
            <Sparkles size={15} className="text-rose" />
            <span className="font-script text-lg text-rose-deep">curtain call</span>
            <Sparkles size={15} className="text-rose" />
          </div>
          <p className="font-serif text-2xl sm:text-3xl text-ink leading-snug mb-5">
            {theatreClosing.reprise}
          </p>
          <a
            href="#surprise"
            className="inline-flex items-center gap-2 font-script text-2xl sm:text-3xl text-rose-deep hover:scale-[1.03] transition-transform"
          >
            <Heart size={18} className="fill-rose/30" />
            {theatreClosing.invitation}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduced ? 0.01 : 0.8 }}
        >
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-white/80 border border-pink-100 shadow-sm">
            <Heart className="text-rose-deep fill-rose/30 animate-pulse-soft" size={28} />
          </div>

          <div className="space-y-5 mb-10">
            {closing.lines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: reduced ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reduced ? 0.01 : 0.6, delay: reduced ? 0 : 0.1 * i }}
                className="text-lg sm:text-xl text-ink-soft leading-relaxed"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.h2
            initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduced ? 0.01 : 0.7, delay: reduced ? 0 : 0.3 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-ink leading-tight mb-10"
          >
            {closing.headline}
          </motion.h2>

          <div className="inline-block">
            <p className="font-script text-2xl text-ink-soft mb-1">
              {closing.signature}
            </p>
            <p className="font-script text-4xl sm:text-5xl text-rose-deep">
              {closing.from}
            </p>
          </div>

          <div className="mt-14 flex items-center justify-center gap-3">
            <span className="h-px w-20 bg-rose/30" />
            <span className="font-script text-2xl text-rose/60">28 December</span>
            <span className="h-px w-20 bg-rose/30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
