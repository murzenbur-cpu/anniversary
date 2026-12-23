"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Music } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function FinalSurprise() {
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const { finalSurprise } = siteConfig;

  const dodgeNo = () => {
    const x = (Math.random() - 0.5) * 180;
    const y = (Math.random() - 0.5) * 120;
    setNoPos({ x, y });
    setNoCount((c) => c + 1);
  };

  return (
    <section id="surprise" className="relative py-24 sm:py-32 px-5 sm:px-8 bg-gradient-to-b from-lavender/20 via-[#fdeef3] to-peach/30 overflow-hidden">
      <div className="absolute inset-0 vignette pointer-events-none" aria-hidden="true" />
      <div className="absolute top-12 left-10 text-rose/10 text-7xl font-script select-none -rotate-12" aria-hidden="true">♪</div>
      <div className="absolute bottom-16 right-10 text-rose/10 text-7xl font-script select-none rotate-12" aria-hidden="true">♫</div>

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-kicker text-2xl sm:text-3xl mb-3">one last thing...</p>
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md border border-pink-100">
            <Music className="text-rose-deep" size={28} />
          </div>
          <h2 className="section-heading text-4xl sm:text-5xl md:text-6xl mb-10 leading-tight">
            {finalSurprise.question}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.div
              key="ask"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-5 min-h-[120px]"
            >
              <button
                onClick={() => setAccepted(true)}
                className="btn-primary text-lg px-10 py-4"
              >
                <Heart size={18} className="fill-white" />
                {finalSurprise.yesText}
              </button>
              <motion.button
                onClick={dodgeNo}
                onMouseEnter={dodgeNo}
                animate={{ x: noPos.x, y: noPos.y }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="btn-soft text-base"
              >
                {noCount === 0
                  ? finalSurprise.noText
                  : noCount < 3
                  ? "Hehe, not an option 🙈"
                  : "Just say yes! 💗"}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="accepted"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="mx-auto max-w-xl bg-white/90 backdrop-blur rounded-[2rem] p-10 sm:p-14 shadow-[0_18px_60px_rgba(212,106,138,0.2)] border border-pink-100"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.1, stiffness: 220 }}
                className="text-6xl mb-5"
              >
                💃❤️🕺
              </motion.div>
              <p className="font-serif text-2xl sm:text-3xl text-ink leading-snug mb-4">
                {finalSurprise.acceptedMessage}
              </p>
              <p className="font-script text-2xl text-rose-deep">
                You just made me the happiest.
              </p>
              <div className="mt-6 flex justify-center gap-2">
                {Array.from({ length: 7 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.06 }}
                    className="text-rose"
                  >
                    ❤
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
