"use client";

import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import SafeOpening from "@/components/SafeOpening";
import TheatreOpening from "@/components/TheatreOpening";
import FloatingHearts from "@/components/FloatingHearts";
import MusicPlayer from "@/components/MusicPlayer";
import Hero from "@/components/Hero";
import DanceGallery from "@/components/DanceGallery";
import FavoriteView from "@/components/FavoriteView";
import Timeline from "@/components/Timeline";
import LoveLetter from "@/components/LoveLetter";
import SecretMessages from "@/components/SecretMessages";
import NeverForget from "@/components/NeverForget";
import FinalSurprise from "@/components/FinalSurprise";
import ClosingSection from "@/components/ClosingSection";

export default function Home() {
  const [siteRevealed, setSiteRevealed] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen bg-cream text-ink overflow-x-hidden">
        <MusicPlayer />

        {!introFinished && (
          <SafeOpening
            onForceEnter={() => {
              setSiteRevealed(true);
              setIntroFinished(true);
            }}
          >
            <TheatreOpening
              onRevealSite={() => setSiteRevealed(true)}
              onComplete={() => setIntroFinished(true)}
            />
          </SafeOpening>
        )}

        {siteRevealed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <FloatingHearts />

            {/* Top nav / anchor hint */}
            <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
              <div className="mx-auto max-w-6xl px-5 sm:px-8 py-4 flex items-center justify-between">
                <a
                  href="#top"
                  className="pointer-events-auto font-script text-2xl sm:text-3xl text-rose-deep drop-shadow-sm hover:scale-105 transition-transform"
                >
                  Zainab <span className="text-rose">♡</span>
                </a>
                <nav className="pointer-events-auto hidden sm:flex items-center gap-5 text-sm font-semibold text-ink-soft bg-white/70 backdrop-blur-md px-5 py-2.5 rounded-full border border-pink-100/80 shadow-sm">
                  <a href="#gallery" className="hover:text-rose-deep transition-colors">Her Dance</a>
                  <a href="#letter" className="hover:text-rose-deep transition-colors">My Letter</a>
                  <a href="#memories" className="hover:text-rose-deep transition-colors">Memories</a>
                </nav>
              </div>
            </header>

            <div id="top">
              <Hero />
            </div>

            <DanceGallery />

            <FavoriteView />

            <div id="memories">
              <Timeline />
            </div>

            <div id="letter">
              <LoveLetter />
            </div>

            <SecretMessages />

            <NeverForget />

            <FinalSurprise />

            <ClosingSection />

            <footer className="bg-blush/60 py-8 px-6 text-center border-t border-pink-100">
              <p className="font-script text-2xl text-rose-deep mb-2">
                Made with all my love, for you.
              </p>
              <p className="text-sm text-ink-soft">
                Murtaza &middot; 28 December &middot; Forever
              </p>
            </footer>
          </motion.div>
        )}
      </main>
    </MotionConfig>
  );
}
