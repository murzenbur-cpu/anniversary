"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, Music, Pause, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { onMusicStateChange, requestMusicPlay } from "@/lib/music";

type Props = {
  onRevealSite: () => void;
  onComplete: () => void;
};

type Stage = "invitation" | "opening" | "welcome" | "done";

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry32(2812);
const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: rng() * 100,
  top: rng() * 100,
  size: 10 + rng() * 18,
  duration: 9 + rng() * 12,
  delay: rng() * 10,
  drift: (rng() - 0.5) * 60,
  symbol: ["❤", "♡", "✦", "✨", "♪", "⋆"][Math.floor(rng() * 6)],
  opacity: 0.25 + rng() * 0.5,
  floating: i % 2 === 0,
}));

function BallerinaOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 130 190"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="66" cy="26" r="9" />
        <circle cx="75" cy="16" r="4.5" />
        <path d="M64 36 C 61 50, 59 62, 61 76" />
        <path d="M61 44 C 46 36, 35 24, 38 11" />
        <path d="M61 44 C 77 34, 88 22, 84 10" />
        <path d="M42 77 Q 61 65, 80 77 Q 61 98, 42 77 Z" />
        <path d="M61 84 C 63 106, 68 128, 72 154" />
        <path d="M60 84 C 50 102, 44 118, 32 130" />
        <path d="M70 154 L 76 159 M32 130 L 25 134" />
        <path d="M22 150 C 44 140, 86 140, 112 150" strokeDasharray="2 6" />
      </g>
    </svg>
  );
}

function RibbonFlourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 60" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M4 42 C 34 10, 58 10, 74 34 C 86 52, 108 52, 124 28 C 140 4, 162 12, 176 34" />
        <path d="M26 48 C 46 28, 62 28, 74 42" strokeDasharray="2 5" />
        <path d="M118 46 C 132 34, 148 34, 160 48" strokeDasharray="2 5" />
      </g>
    </svg>
  );
}

export default function TheatreOpening({
  onRevealSite,
  onComplete,
}: Props) {
  const reduced = useReducedMotion();
  const [stage, setStage] = useState<Stage>("invitation");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const triggeredRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return onMusicStateChange(setMusicPlaying);
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const openSurprise = () => {
    if (triggeredRef.current || stage !== "invitation") return;
    triggeredRef.current = true;
    setEnvelopeOpen(true);
    setStage("opening");

    const curtainDelay = reduced ? 80 : 950;
    const welcomeDelay = reduced ? 220 : 2650;

    schedule(() => {
      onRevealSite();
      // Always land on the welcome view even if a frame/animation is delayed.
      schedule(() => setStage("welcome"), reduced ? 80 : 1700);
    }, curtainDelay);

    // Graceful fallback: never leave her stuck on the curtain screen.
    schedule(() => {
      onRevealSite();
      setEnvelopeOpen(true);
      setStage("welcome");
    }, welcomeDelay + 1800);
  };

  const begin = () => {
    if (stage !== "welcome") return;
    setStage("done");
    onComplete();
    schedule(() => {
      window.scrollTo({
        top: 0,
        behavior: reduced ? "auto" : "smooth",
      });
    }, 60);
  };

  const curtainsOpen = stage === "welcome" || stage === "done";
  const showWelcome = stage === "welcome";
  const curtainDuration = reduced ? 0.01 : 1.8;

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          key="theatre"
          className="fixed inset-0 z-[100] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.85, ease: "easeInOut" }}
          role="dialog"
          aria-modal={stage !== "welcome"}
          aria-label="A surprise for Zainab"
        >
          {/* Dreamy pastel pink backdrop (fades away as curtains open) */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-[#fde8ee] via-[#fff2f6] to-[#f5e8f2] paper-grain"
            animate={{ opacity: curtainsOpen ? 0 : 1 }}
            transition={{ duration: reduced ? 0.01 : 1.4, delay: reduced ? 0 : 0.3 }}
          />

          {/* Soft glowing spotlight */}
          <div
            className="theatre-spotlight pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[75vh] w-[75vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.7) 0%, rgba(255,224,235,0.3) 45%, transparent 72%)",
            }}
            animate={{
              opacity: curtainsOpen ? 0.35 : 0.55,
              scale: curtainsOpen ? 1.15 : 1,
            }}
            transition={{ duration: reduced ? 0.01 : 1.8 }}
            aria-hidden="true"
          />

          {/* Floating hearts, stars & sparkles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {PARTICLES.map((p) => (
              <span
                key={p.id}
                className={p.floating ? "theatre-float absolute" : "theatre-sparkle absolute"}
                style={
                  {
                    left: `${p.left}%`,
                    top: p.floating ? "auto" : `${p.top}%`,
                    bottom: p.floating ? "-30px" : "auto",
                    fontSize: `${p.size}px`,
                    color: p.id % 3 === 0 ? "#d46a8a" : "#c9b3e6",
                    opacity: p.opacity,
                    ["--duration"]: `${p.duration}s`,
                    ["--delay"]: `${p.delay}s`,
                    ["--drift"]: `${p.drift}px`,
                  } as CSSProperties
                }
              >
                {p.symbol}
              </span>
            ))}
          </div>

          {/* Delicate ballet-inspired ornaments */}
          <motion.div
            className="pointer-events-none absolute inset-0"
            animate={{ opacity: curtainsOpen ? 0.12 : 0.28 }}
            transition={{ duration: 1 }}
            aria-hidden="true"
          >
            <BallerinaOrnament className="absolute bottom-[6%] left-[3%] w-20 sm:w-32 text-rose-deep/60 -rotate-6" />
            <BallerinaOrnament className="absolute bottom-[8%] right-[3%] w-20 sm:w-32 text-rose-deep/60 rotate-6 scale-x-[-1]" />
            <RibbonFlourish className="absolute top-[16%] left-[8%] w-28 sm:w-44 text-rose/60" />
            <RibbonFlourish className="absolute top-[18%] right-[8%] w-28 sm:w-44 text-rose/60 scale-x-[-1]" />
          </motion.div>

          {/* Velvet theatre curtains */}
          <motion.div
            className="theatre-velvet theatre-velvet-left theatre-curtain-sway absolute inset-y-0 left-0 z-20 w-[52%] origin-left"
            initial={{ x: "0%" }}
            animate={{ x: curtainsOpen ? "-103%" : "0%" }}
            transition={{ duration: curtainDuration, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="gold-trim absolute inset-y-0 right-0 w-1.5 opacity-70" />
            <div className="absolute right-0 top-[58%] h-16 w-6 rounded-l-full bg-gradient-to-b from-[#f2d7a4] to-[#b8864b] opacity-80" />
          </motion.div>
          <motion.div
            className="theatre-velvet theatre-velvet-right theatre-curtain-sway absolute inset-y-0 right-0 z-20 w-[52%] origin-right"
            initial={{ x: "0%" }}
            animate={{ x: curtainsOpen ? "103%" : "0%" }}
            transition={{ duration: curtainDuration, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="gold-trim absolute inset-y-0 left-0 w-1.5 opacity-70" />
            <div className="absolute left-0 top-[58%] h-16 w-6 rounded-r-full bg-gradient-to-b from-[#f2d7a4] to-[#b8864b] opacity-80" />
          </motion.div>

          {/* Theatre valance (stays as a soft frame) */}
          <motion.div
            className="theatre-valance pointer-events-none absolute inset-x-0 top-0 z-30 h-16 sm:h-24"
            animate={{ opacity: curtainsOpen ? 0.4 : 1, y: curtainsOpen ? -12 : 0 }}
            transition={{ duration: reduced ? 0.01 : 1.2 }}
            aria-hidden="true"
          >
            <div className="gold-trim absolute inset-x-0 top-0 h-1 opacity-80" />
          </motion.div>

          {/* Stage floor glow */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-t from-[#b04d70]/25 to-transparent"
            animate={{ opacity: curtainsOpen ? 0 : 1 }}
            transition={{ duration: reduced ? 0.01 : 1 }}
            aria-hidden="true"
          />

          {/* Invitation / envelope content (in front of closed curtains) */}
          <AnimatePresence>
            {stage === "invitation" || stage === "opening" ? (
              <motion.div
                key="invitation"
                className="absolute inset-0 z-40 flex items-center justify-center px-5 sm:px-8 pt-12 pb-14"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: reduced ? 0.01 : 0.7 } }}
              >
                <div className="max-w-lg w-full text-center">
                  <motion.p
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduced ? 0.01 : 0.7 }}
                    className="font-script text-3xl sm:text-4xl text-white drop-shadow-[0_2px_10px_rgba(74,20,42,0.45)] mb-2"
                  >
                    {siteConfig.opening.greeting}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduced ? 0.01 : 0.7, delay: reduced ? 0 : 0.12 }}
                    className="text-white/95 text-base sm:text-lg leading-relaxed max-w-sm mx-auto drop-shadow-[0_1px_8px_rgba(74,20,42,0.4)] mb-8"
                  >
                    {siteConfig.opening.invitation}
                  </motion.p>

                  {/* Heart-sealed envelope */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: reduced ? 0.01 : 0.8, delay: reduced ? 0 : 0.2 }}
                    className="relative mx-auto w-full max-w-[330px] select-none"
                  >
                    <div className="relative mx-auto w-full aspect-[4/3]" style={{ perspective: 900 }}>
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#fff4f7] to-[#f6d8e2] shadow-[0_24px_70px_rgba(74,20,42,0.45)] border border-[#f2cfd9]" />
                      <div
                        className="absolute inset-x-0 bottom-0 h-[62%] rounded-b-xl bg-gradient-to-t from-[#edc1d0] to-[#f8e1e9]"
                        style={{ clipPath: "polygon(0 100%, 50% 18%, 100% 100%)" }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 w-1/2 rounded-l-xl bg-[#f6dce5]"
                        style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                      />
                      <div
                        className="absolute inset-y-0 right-0 w-1/2 rounded-r-xl bg-[#f2d3df]"
                        style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
                      />

                      {/* Letter rising out */}
                      <motion.div
                        className="absolute left-[10%] right-[10%] top-[14%] h-[58%] rounded-lg bg-[#fffdfb] border border-[#f3dce4] shadow-md flex flex-col items-center justify-center px-4 z-[2]"
                        animate={envelopeOpen ? { y: -74, opacity: 1 } : { y: 0, opacity: 0.95 }}
                        transition={{ duration: reduced ? 0.01 : 0.85, ease: "easeOut" }}
                      >
                        <p className="font-script text-2xl sm:text-3xl text-rose-deep leading-snug">
                          {siteConfig.opening.envelopeNote}
                        </p>
                        {envelopeOpen && (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: reduced ? 0.01 : 0.5, delay: reduced ? 0 : 0.35 }}
                            className="mt-2 text-xs sm:text-sm text-ink-soft"
                          >
                            A little world of dance, just for you 💗
                          </motion.p>
                        )}
                      </motion.div>

                      {/* Flap */}
                      <motion.div
                        className="absolute inset-x-0 top-0 h-[58%] z-[3] origin-top"
                        animate={envelopeOpen ? { rotateX: 180 } : { rotateX: 0 }}
                        transition={{ duration: reduced ? 0.01 : 0.7, ease: "easeInOut" }}
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        <div
                          className="absolute inset-0 rounded-t-xl bg-gradient-to-b from-[#fff7fa] to-[#f4d6e1] border-t border-x border-[#eec7d4]"
                          style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0)" }}
                        />
                      </motion.div>

                      {/* Wax heart seal */}
                      <motion.div
                        className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-[4]"
                        animate={envelopeOpen ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                        transition={{ duration: reduced ? 0.01 : 0.35 }}
                      >
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#d46a8a] to-[#b24869] shadow-[0_8px_20px_rgba(74,20,42,0.35)] border-4 border-[#f8e1e9]">
                          <Heart size={26} className="fill-white text-white" />
                        </div>
                      </motion.div>
                    </div>
                    <p className="mt-4 font-script text-lg text-white/85 tracking-wide drop-shadow">
                      {siteConfig.opening.envelopeLabel}
                    </p>
                  </motion.div>

                  {/* Actions */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduced ? 0.01 : 0.7, delay: reduced ? 0 : 0.35 }}
                    className="mt-9 flex flex-col items-center gap-4"
                  >
                    <button
                      type="button"
                      onClick={openSurprise}
                      disabled={stage !== "invitation"}
                      className="btn-primary text-base sm:text-lg px-9 py-4 disabled:opacity-70 disabled:cursor-default"
                    >
                      <Sparkles size={18} />
                      {siteConfig.opening.openButton}
                    </button>
                    <button
                      type="button"
                      onClick={requestMusicPlay}
                      className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-md border border-white/40 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-white/30 transition-colors"
                    >
                      {musicPlaying ? <Pause size={15} /> : <Music size={15} />}
                      {musicPlaying
                        ? siteConfig.opening.musicPlayingLabel
                        : siteConfig.opening.musicButton}
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Welcome message as the curtains part */}
          <AnimatePresence>
            {showWelcome && (
              <motion.div
                key="welcome"
                className="absolute inset-0 z-40 flex items-center justify-center px-5 sm:px-8 pt-16 pb-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0.01 : 0.6 }}
              >
                <div className="absolute inset-0 bg-blush/35 backdrop-blur-[2px]" aria-hidden="true" />
                <motion.div
                  initial={{ opacity: 0, y: reduced ? 0 : 26, scale: reduced ? 1 : 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: reduced ? 0.01 : 0.9, ease: "easeOut" }}
                  className="relative w-full max-w-2xl rounded-[2rem] bg-[#fffaf8]/95 border border-pink-100 shadow-[0_24px_80px_rgba(74,20,42,0.18)] px-7 sm:px-12 py-10 sm:py-14 text-center"
                >
                  <span className="tape -top-2 left-8 hidden sm:block" aria-hidden="true" />
                  <span className="tape tape-r -top-2 right-8 hidden sm:block" aria-hidden="true" />

                  <motion.div
                    className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blush"
                    animate={{ scale: [1, 1.07, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Heart size={26} className="fill-rose/40 text-rose-deep" />
                  </motion.div>

                  <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ink leading-tight mb-7">
                    {siteConfig.opening.welcomeHeading}
                  </h2>

                  <div className="space-y-4 mb-9">
                    {siteConfig.opening.welcomeLines.map((line, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: reduced ? 0.01 : 0.6,
                          delay: reduced ? 0 : 0.2 + i * 0.14,
                        }}
                        className="text-base sm:text-lg text-ink-soft leading-relaxed"
                      >
                        {line}
                      </motion.p>
                    ))}
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={begin}
                      className="btn-primary text-base sm:text-lg px-10 py-4"
                    >
                      <Heart size={18} className="fill-white" />
                      {siteConfig.opening.beginButton}
                    </button>
                    <button
                      type="button"
                      onClick={requestMusicPlay}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-rose-deep/80 hover:text-rose-deep transition-colors py-1"
                    >
                      {musicPlaying ? <Pause size={14} /> : <Music size={14} />}
                      {musicPlaying
                        ? siteConfig.opening.musicPlayingLabel
                        : siteConfig.opening.musicButton}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
