"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/lib/config";

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry32(2805);
const SPARKLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: rng() * 100,
  top: rng() * 100,
  size: 10 + rng() * 16,
  duration: 3 + rng() * 4,
  delay: rng() * 5,
  symbol: ["✦", "✨", "♡", "⋆"][Math.floor(rng() * 4)],
}));

const HEART_GRADIENTS = [
  ["#f9c8d8", "#e78fae"],
  ["#e4d2f5", "#c6a7e8"],
  ["#fbd9c8", "#f0a98c"],
  ["#f7c6dc", "#e58bb3"],
  ["#dfd3f2", "#bfa4e5"],
];

const CLICK_SPARKLES = Array.from({ length: 6 }, (_, i) => {
  const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
  return {
    id: i,
    x: Math.cos(angle) * 52,
    y: Math.sin(angle) * 52,
    symbol: ["✦", "✨", "♡"][i % 3],
  };
});

const staggerGroup = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const heartItem = {
  hidden: { opacity: 0, y: 24, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function NeverForget() {
  const reduced = useReducedMotion();
  const { neverForget } = siteConfig;
  const hearts = neverForget.hearts;
  const [opened, setOpened] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [burst, setBurst] = useState<{ id: string; key: number } | null>(null);
  const finalRef = useRef<HTMLDivElement | null>(null);
  const burstCount = useRef(0);
  const allOpened = opened.length === hearts.length;
  const activeHeart = hearts.find((h) => h.id === activeId) ?? null;
  const activeIndex = hearts.findIndex((h) => h.id === activeId);

  useEffect(() => {
    if (!allOpened || !finalRef.current) return;
    const id = window.setTimeout(() => {
      finalRef.current?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "center",
      });
    }, 420);
    return () => window.clearTimeout(id);
  }, [allOpened, reduced]);

  useEffect(() => {
    if (!burst) return;
    const id = window.setTimeout(() => setBurst(null), reduced ? 0 : 800);
    return () => window.clearTimeout(id);
  }, [burst, reduced]);

  const openHeart = (id: string) => {
    setActiveId(id);
    setOpened((prev) => (prev.includes(id) ? prev : [...prev, id]));
    if (!reduced) {
      burstCount.current += 1;
      setBurst({ id, key: burstCount.current });
    }
  };

  return (
    <section className="relative py-20 sm:py-28 px-5 sm:px-8 bg-gradient-to-b from-lavender/20 via-blush/55 to-[#fff3f7] overflow-hidden paper-grain">
      <div className="pointer-events-none absolute -top-16 -left-16 h-72 w-72 rounded-full bg-lavender/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-20 -right-16 h-80 w-80 rounded-full bg-rose/15 blur-3xl" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {SPARKLES.map((s) => (
          <span
            key={s.id}
            className="theatre-sparkle absolute"
            style={
              {
                left: `${s.left}%`,
                top: `${s.top}%`,
                fontSize: `${s.size}px`,
                color: s.id % 3 === 0 ? "#d46a8a" : "#c9b3e6",
                ["--duration"]: `${s.duration}s`,
                ["--delay"]: `${s.delay}s`,
              } as CSSProperties
            }
          >
            {s.symbol}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="section-kicker text-2xl sm:text-3xl mb-3 flex items-center justify-center gap-2">
            <Sparkles size={20} className="text-rose" />
            five pieces of my heart
            <Sparkles size={20} className="text-rose" />
          </p>
          <h2 className="section-heading text-4xl sm:text-5xl md:text-6xl mb-5">
            {neverForget.title}
          </h2>
          <p className="text-ink-soft text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            {neverForget.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 justify-items-center"
        >
          {hearts.map((heart, i) => {
            const isOpened = opened.includes(heart.id);
            const isActive = activeId === heart.id;
            const [start, end] = HEART_GRADIENTS[i % HEART_GRADIENTS.length];
            return (
              <motion.div key={heart.id} variants={heartItem} className="w-full flex justify-center">
                <motion.button
                  type="button"
                  onClick={() => openHeart(heart.id)}
                  animate={
                    isActive && !reduced
                      ? { scale: [1, 1.12, 1], y: [0, -10, 0] }
                      : { scale: isActive ? 1.06 : 1, y: 0 }
                  }
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  aria-label={`Open reminder ${i + 1}: ${heart.title}`}
                  aria-pressed={isActive}
                  className="group relative flex flex-col items-center gap-2.5 rounded-3xl px-2 py-3 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-rose/35 min-w-[88px]"
                >
                  <span
                    className={`relative block h-24 w-24 sm:h-28 sm:w-28 ${reduced ? "" : "animate-gentle-bob"}`}
                    style={{
                      animationDelay: `${i * 0.45}s`,
                      filter: isOpened || isActive
                        ? "drop-shadow(0 10px 20px rgba(212,106,138,0.38))"
                        : "drop-shadow(0 8px 14px rgba(212,106,138,0.18))",
                    }}
                  >
                    <svg viewBox="0 0 100 92" className="h-full w-full" aria-hidden="true">
                      <defs>
                        <linearGradient id={`heart-grad-${heart.id}`} x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor={start} />
                          <stop offset="100%" stopColor={end} />
                        </linearGradient>
                      </defs>
                      <path
                        d="M50 86 C 20 66, 5 49, 5 31 C 5 15, 17 5, 31 5 C 40 5, 47 10, 50 18 C 53 10, 60 5, 69 5 C 83 5, 95 15, 95 31 C 95 49, 80 66, 50 86 Z"
                        fill={`url(#heart-grad-${heart.id})`}
                        stroke="rgba(255,255,255,0.85)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M22 28 C 22 19, 29 14, 36 14"
                        fill="none"
                        stroke="rgba(255,255,255,0.7)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center">
                      {isOpened ? (
                        <Sparkles size={22} className="text-white drop-shadow" />
                      ) : (
                        <Heart size={22} className="fill-white/80 text-white/95" />
                      )}
                    </span>
                    {isActive && (
                      <span
                        className="absolute inset-0 rounded-full border border-rose/40 animate-ping opacity-50"
                        aria-hidden="true"
                      />
                    )}
                    {burst?.id === heart.id && (
                      <span
                        key={burst.key}
                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        {CLICK_SPARKLES.map((p) => (
                          <motion.span
                            key={p.id}
                            initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                            animate={{ opacity: 0, x: p.x, y: p.y, scale: 1.15 }}
                            transition={{ duration: 0.75, ease: "easeOut" }}
                            className="absolute text-base text-rose-deep drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
                          >
                            {p.symbol}
                          </motion.span>
                        ))}
                      </span>
                    )}
                  </span>
                  <span className="font-script text-lg sm:text-xl text-rose-deep/85 group-hover:text-rose-deep transition-colors">
                    {isOpened ? "opened ♡" : `heart ${i + 1}`}
                  </span>
                </motion.button>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="mt-8 text-center text-xs font-bold uppercase tracking-[0.2em] text-ink-soft/70">
          {opened.length} of {hearts.length} opened
        </p>

        <div className="mt-8 min-h-[210px] sm:min-h-[220px] flex justify-center" aria-live="polite">
          <AnimatePresence mode="wait">
            {activeHeart ? (
              <motion.div
                key={activeHeart.id}
                initial={{ opacity: 0, y: reduced ? 0 : 18, scale: reduced ? 1 : 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: reduced ? 0 : -12, scale: reduced ? 1 : 0.98 }}
                transition={{ duration: reduced ? 0.01 : 0.45, ease: "easeOut" }}
                className="relative w-full max-w-2xl rounded-[1.8rem] bg-[#fffdfb]/95 border border-pink-100 shadow-[0_16px_50px_rgba(212,106,138,0.15)] px-7 sm:px-12 py-9 sm:py-11 text-center"
              >
                <span className="tape -top-2 left-8 hidden sm:block" aria-hidden="true" />
                <span className="tape tape-r -top-2 right-8 hidden sm:block" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="absolute top-4 right-4 p-2 rounded-full text-ink-soft hover:bg-blush hover:text-rose-deep transition-colors"
                  aria-label="Close reminder"
                >
                  <X size={18} />
                </button>
                <span className="font-script text-xl text-rose-deep/70 block mb-2">
                  reminder {activeIndex + 1}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-ink leading-snug mb-4">
                  {activeHeart.title}
                </h3>
                <p className="font-script text-2xl sm:text-[1.75rem] text-rose-deep leading-relaxed">
                  {activeHeart.message}
                </p>
                <div className="mt-6 flex justify-center gap-2 text-rose/40" aria-hidden="true">
                  <Sparkles size={14} />
                  <span>♡</span>
                  <Sparkles size={14} />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0.01 : 0.25 }}
                className="self-center text-center"
              >
                <p className="font-script text-2xl sm:text-3xl text-rose-deep/75">
                  Tap any heart to read what I saved for you ♡
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {allOpened && (
            <motion.div
              ref={finalRef}
              initial={{ opacity: 0, y: reduced ? 0 : 30, scale: reduced ? 1 : 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reduced ? 0.01 : 0.9, ease: "easeOut" }}
              className="relative mx-auto mt-14 max-w-3xl overflow-hidden rounded-[2.2rem] border border-rose/25 bg-gradient-to-br from-[#fff6f9] via-[#fdeaf1] to-[#f1e7f8] px-7 sm:px-14 py-12 sm:py-16 text-center shadow-[0_24px_70px_rgba(212,106,138,0.22)]"
            >
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 30%, rgba(255,255,255,0.85) 0%, transparent 65%)",
                }}
                aria-hidden="true"
              />
              <motion.div
                className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/85 shadow-sm border border-pink-100"
                animate={reduced ? undefined : { scale: [1, 1.08, 1] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart size={28} className="fill-rose/40 text-rose-deep" />
              </motion.div>
              <p className="section-kicker text-2xl sm:text-3xl mb-4 relative">
                {neverForget.finalMessage.heading}
              </p>
              <p className="font-serif text-3xl sm:text-4xl md:text-5xl text-ink leading-snug relative">
                {neverForget.finalMessage.message}
              </p>
              <div className="mt-8 flex justify-center gap-3 text-rose-deep/60" aria-hidden="true">
                <span>✦</span>
                <span>♡</span>
                <span>✨</span>
                <span>♡</span>
                <span>✦</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
