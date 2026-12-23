"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function EnvelopeIntro({ onOpen }: { onOpen: () => void }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    // give the animation a moment, then reveal the site
    setTimeout(() => {
      onOpen();
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 900);
  };

  return (
    <AnimatePresence>
      {!opened ? (
        <motion.div
          key="envelope"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-b from-[#fde8ee] via-[#fff5f8] to-[#f3eaf8] paper-grain px-6"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* decorative corners */}
          <div className="absolute top-8 left-8 font-script text-3xl text-rose/30 select-none">♡</div>
          <div className="absolute bottom-8 right-8 font-script text-3xl text-rose/30 select-none">♡</div>
          <div className="absolute top-10 right-10 text-2xl text-lavender-deep/40 select-none">♪</div>
          <div className="absolute bottom-10 left-10 text-2xl text-lavender-deep/40 select-none">✦</div>

          <div className="max-w-lg w-full text-center">
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-script text-2xl sm:text-3xl text-rose-deep mb-3"
            >
              A little something for you...
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-serif text-4xl sm:text-5xl text-ink mb-10 leading-tight"
            >
              For {siteConfig.toName},
              <br />
              <span className="text-rose-deep">with all my love</span>
            </motion.h1>

            {/* Envelope */}
            <motion.button
              onClick={handleOpen}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="group relative mx-auto block w-full max-w-[340px] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-rose/30 rounded-lg"
              aria-label="Open the letter"
            >
              <div className="relative mx-auto w-full aspect-[4/3]">
                {/* envelope body */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-[#f7dfe6] to-[#f2cfd9] shadow-[0_20px_60px_rgba(212,106,138,0.28)] border border-[#eec8d5]" />
                {/* bottom fold */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-[#efc2d1] to-[#f5dbe4] rounded-b-lg"
                  style={{ clipPath: "polygon(0 100%, 50% 20%, 100% 100%)" }}
                />
                {/* left fold */}
                <div
                  className="absolute inset-y-0 left-0 w-1/2 bg-[#f3d5df] rounded-l-lg"
                  style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                />
                {/* right fold */}
                <div
                  className="absolute inset-y-0 right-0 w-1/2 bg-[#f0ccd8] rounded-r-lg"
                  style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
                />
                {/* top flap */}
                <motion.div
                  className="absolute inset-x-0 top-0 h-[58%] origin-top"
                  animate={opened ? { rotateX: 180 } : { rotateX: 0 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  style={{ transformStyle: "preserve-3d", perspective: 800 }}
                >
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-[#fbe9ee] to-[#f3d3de] rounded-t-lg border-t border-x border-[#eec8d5]"
                    style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0)" }}
                  />
                </motion.div>
                {/* seal */}
                <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-10">
                  <motion.div
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#d46a8a] to-[#c45575] shadow-lg border-4 border-[#f5dbe4] group-hover:scale-110 transition-transform duration-300"
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Heart className="text-white fill-white" size={26} />
                  </motion.div>
                </div>
                {/* letter peeking */}
                <motion.div
                  className="absolute left-[10%] right-[10%] top-[18%] h-[55%] bg-[#fffaf7] rounded-md shadow-sm border border-pink-50 flex items-center justify-center"
                  animate={opened ? { y: -60 } : { y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  <p className="font-script text-rose-deep text-xl sm:text-2xl px-4 text-center leading-snug">
                    Happy Anniversary, my love
                  </p>
                </motion.div>
              </div>

              <p className="mt-8 font-sans text-sm tracking-[0.18em] uppercase text-ink-soft font-semibold">
                <span className="inline-block animate-pulse-soft">Tap to open</span>
              </p>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-10 font-script text-xl text-ink-soft/70"
            >
              made with love, by {siteConfig.fromName}
            </motion.p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="opening"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#fde8ee]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <span className="text-6xl block mb-4">💌</span>
            <p className="font-script text-3xl text-rose-deep">For you, Zainab...</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
