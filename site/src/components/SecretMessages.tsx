"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";
import { siteConfig } from "@/lib/config";

const COLORS = [
  "from-[#f9dbe5] to-[#f5cdd9]",
  "from-[#eadcf5] to-[#dcc9ef]",
  "from-[#fde4d6] to-[#f9d2be]",
  "from-[#fbe3ea] to-[#f4ceda]",
  "from-[#e8def2] to-[#d8c9ea]",
  "from-[#fce9df] to-[#f6d9cb]",
];

export default function SecretMessages() {
  const [active, setActive] = useState<number | null>(null);
  const { secretMessages } = siteConfig;

  return (
    <section className="relative py-20 sm:py-28 px-5 sm:px-8 bg-gradient-to-b from-cream to-lavender/20 overflow-hidden">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="section-kicker text-2xl sm:text-3xl mb-3">psst... tap a heart</p>
          <h2 className="section-heading text-4xl sm:text-5xl md:text-6xl mb-5">
            {secretMessages.title}
          </h2>
          <p className="text-ink-soft text-lg max-w-2xl mx-auto">
            {secretMessages.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-7 max-w-3xl mx-auto">
          {secretMessages.messages.map((msg, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={() => setActive(i)}
              className={`group relative aspect-square rounded-3xl bg-gradient-to-br ${COLORS[i % COLORS.length]} border border-white/70 shadow-[0_10px_30px_rgba(74,54,64,0.08)] hover:shadow-[0_14px_40px_rgba(212,106,138,0.20)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center cursor-pointer`}
              aria-label={`Open secret message ${i + 1}`}
            >
              <div className="text-center">
                <Heart
                  size={36}
                  className="mx-auto text-rose-deep fill-white/70 group-hover:scale-110 group-hover:fill-rose/40 transition-all duration-300"
                />
                <span className="mt-3 block font-script text-lg text-ink-soft/80">
                  tap me
                </span>
              </div>
              <span className="absolute top-3 right-4 text-white/60 text-xl font-serif">
                {i + 1}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center p-6 bg-ink/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="relative max-w-md w-full bg-[#fffaf8] rounded-[2rem] p-10 sm:p-12 shadow-2xl border border-pink-100 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 p-2 rounded-full text-ink-soft hover:bg-blush hover:text-rose-deep transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blush">
                <Heart className="text-rose-deep fill-rose/40" size={26} />
              </div>
              <p className="font-script text-2xl text-rose-deep/70 mb-3">
                a little secret #{active + 1}
              </p>
              <p className="font-serif text-2xl sm:text-3xl text-ink leading-snug">
                {secretMessages.messages[active]}
              </p>
              <div className="mt-8 flex justify-center gap-2 text-rose/40">
                <span>♡</span>
                <span>♡</span>
                <span>♡</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
