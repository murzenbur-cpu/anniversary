"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function LoveLetter() {
  const { loveLetter } = siteConfig;
  return (
    <section className="relative py-20 sm:py-28 px-5 sm:px-8 bg-gradient-to-b from-peach/30 via-[#fff8f6] to-cream overflow-hidden">
      <div className="absolute top-16 left-6 text-rose/10 text-8xl font-script select-none -rotate-12" aria-hidden="true">
        love
      </div>
      <div className="absolute bottom-10 right-8 text-lavender-deep/15 text-7xl font-script select-none rotate-12" aria-hidden="true">
        you
      </div>

      <div className="relative mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="section-kicker text-2xl sm:text-3xl mb-3">from my heart to yours</p>
          <h2 className="section-heading text-4xl sm:text-5xl md:text-6xl">
            {loveLetter.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative bg-[#fffdfb] rounded-sm shadow-[0_18px_60px_rgba(74,54,64,0.10)] border border-[#f0e4dc] px-7 sm:px-12 md:px-16 py-10 sm:py-14"
        >
          {/* paper lines effect */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.35] rounded-sm"
            style={{
              backgroundImage:
                "repeating-linear-gradient(transparent, transparent 31px, #f3dfe5 31px, #f3dfe5 32px)",
              backgroundPosition: "0 40px",
            }}
            aria-hidden="true"
          />
          {/* red margin line */}
          <div className="absolute top-0 bottom-0 left-12 sm:left-16 w-px bg-rose/20 hidden sm:block" aria-hidden="true" />

          {/* stamp */}
          <div className="absolute top-6 right-6 sm:top-8 sm:right-10 rotate-[12deg]">
            <div className="w-16 h-20 sm:w-20 sm:h-24 border-2 border-rose/30 rounded-sm bg-blush/50 flex flex-col items-center justify-center p-1">
              <Heart className="text-rose-deep fill-rose/30 mb-1" size={22} />
              <span className="text-[9px] uppercase tracking-widest text-rose-deep/70 font-bold text-center leading-tight">
                Forever
                <br />
                Yours
              </span>
            </div>
          </div>

          <div className="relative">
            <p className="font-script text-3xl sm:text-4xl text-rose-deep mb-8">
              {loveLetter.greeting}
            </p>
            <div className="space-y-5">
              {loveLetter.paragraphs.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 * i }}
                  className="text-[1.02rem] sm:text-lg leading-[1.9] text-ink-soft"
                >
                  {para}
                </motion.p>
              ))}
            </div>
            <div className="mt-10 pt-6">
              <p className="font-script text-2xl text-ink-soft mb-1">
                {loveLetter.signature}
              </p>
              <p className="font-script text-4xl sm:text-5xl text-rose-deep">
                {loveLetter.from}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
