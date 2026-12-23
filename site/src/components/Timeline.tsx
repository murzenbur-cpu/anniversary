"use client";

import { motion } from "framer-motion";
import { Heart, CalendarHeart } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function Timeline() {
  const items = siteConfig.timeline.items;
  return (
    <section className="relative py-20 sm:py-28 px-5 sm:px-8 bg-cream paper-grain overflow-hidden">
      <div className="absolute top-10 right-8 text-rose/10 text-7xl font-script select-none" aria-hidden="true">
        love
      </div>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-16"
        >
          <p className="section-kicker text-2xl sm:text-3xl mb-3 flex items-center justify-center gap-2">
            <CalendarHeart size={22} className="text-rose" />
            our story
          </p>
          <h2 className="section-heading text-4xl sm:text-5xl md:text-6xl mb-5">
            {siteConfig.timeline.title}
          </h2>
          <p className="text-ink-soft text-lg max-w-2xl mx-auto leading-relaxed">
            {siteConfig.timeline.subtitle}
          </p>
        </motion.div>

        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-rose/40 via-lavender-deep/40 to-rose/20 sm:-translate-x-1/2" aria-hidden="true" />

          <div className="space-y-10 sm:space-y-14">
            {items.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24, x: isLeft ? -10 : 10 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className={`relative flex items-start gap-6 sm:gap-0 ${
                    isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* dot */}
                  <div className="absolute left-5 sm:left-1/2 -translate-x-1/2 mt-6 z-10">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white border-2 border-rose/40 shadow-md">
                      <Heart size={16} className="text-rose-deep fill-rose/30" />
                    </span>
                  </div>

                  {/* spacer for desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* card */}
                  <div className={`pl-14 sm:pl-0 sm:w-1/2 ${isLeft ? "sm:pr-14" : "sm:pl-14"}`}>
                    <div className="bg-white/90 backdrop-blur rounded-2xl p-6 sm:p-7 border border-pink-100 shadow-[0_8px_28px_rgba(74,54,64,0.06)] hover:shadow-[0_12px_36px_rgba(212,106,138,0.12)] transition-shadow">
                      <p className="inline-block font-script text-xl text-rose-deep mb-2">
                        {item.date}
                      </p>
                      <h3 className="font-serif text-2xl text-ink mb-2">
                        {item.title}
                      </h3>
                      <p className="text-ink-soft leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <p className="mt-12 text-center text-sm text-ink-soft/70 italic">
          (You can edit these memories in <code className="bg-blush px-1.5 py-0.5 rounded text-rose-deep not-italic">src/lib/config.ts</code>)
        </p>
      </div>
    </section>
  );
}
