"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Play, Pause, Maximize, Heart } from "lucide-react";
import { motion } from "framer-motion";
import type { VideoItem } from "@/lib/config";

type Props = {
  video: VideoItem;
  featured?: boolean;
  className?: string;
  aspect?: string;
  animateOnView?: boolean;
};

export default function VideoCard({
  video,
  featured = false,
  className = "",
  aspect = "aspect-[4/5]",
  animateOnView = true,
}: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const instanceId = useId();
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  // Pause this video when another one starts
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail !== instanceId && videoRef.current) {
        videoRef.current.pause();
      }
    };
    window.addEventListener("zainab-video-play", handler as EventListener);
    return () =>
      window.removeEventListener("zainab-video-play", handler as EventListener);
  }, [instanceId]);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      try {
        await v.play();
        setStarted(true);
      } catch {
        /* autoplay blocked or other */
      }
    } else {
      v.pause();
    }
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen();
    else if ((v as unknown as { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen) {
      (v as unknown as { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
    }
  };

  return (
    <motion.article
      initial={animateOnView ? { opacity: 0, y: 30 } : false}
      whileInView={animateOnView ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`group relative ${className}`}
    >
      <div
        className={`relative bg-white p-3 sm:p-4 rounded-[1.6rem] shadow-[0_12px_40px_rgba(74,54,64,0.10)] border border-pink-100/80 ${
          featured
            ? "ring-2 ring-rose/40 shadow-[0_18px_60px_rgba(212,106,138,0.22)]"
            : ""
        }`}
      >
        {/* tape decorations */}
        <span className="tape -top-2 left-6 hidden sm:block" aria-hidden="true" />
        <span className="tape tape-r -top-2 right-6 hidden sm:block" aria-hidden="true" />

        {featured && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-deep to-rose px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-lg">
              <Heart size={12} className="fill-white" /> My Favourite
            </span>
          </div>
        )}

        <div className={`video-frame ${aspect}`}>
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            playsInline
            preload="metadata"
            controls={started}
            className="absolute inset-0 h-full w-full object-cover"
            onPlay={() => {
              window.dispatchEvent(
                new CustomEvent("zainab-video-play", { detail: instanceId })
              );
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
          {!started && (
            <button
              onClick={togglePlay}
              className="play-overlay"
              aria-label={`Play video: ${video.title}`}
            >
              <span className="play-badge">
                <Play size={26} className="ml-1 fill-rose-deep text-rose-deep" />
              </span>
            </button>
          )}
          {started && !playing && (
            <div className="pointer-events-none absolute inset-x-0 bottom-12 top-0 flex items-center justify-center bg-black/10">
              <button
                onClick={togglePlay}
                className="pointer-events-auto play-badge border-0 cursor-pointer"
                aria-label={`Resume video: ${video.title}`}
              >
                <Play size={26} className="ml-1 fill-rose-deep text-rose-deep" />
              </button>
            </div>
          )}
        </div>

        {/* controls row */}
        <div className="mt-3 flex items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1.5 text-xs font-bold text-rose-deep hover:bg-pink-100 transition-colors"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause size={13} /> : <Play size={13} className="ml-0.5" />}
              {playing ? "Pause" : "Play"}
            </button>
            <button
              onClick={handleFullscreen}
              className="inline-flex items-center justify-center rounded-full bg-blush p-2 text-rose-deep hover:bg-pink-100 transition-colors"
              aria-label="Full screen"
              title="Full screen"
            >
              <Maximize size={13} />
            </button>
          </div>
          <span className="font-script text-lg text-rose-deep/70 select-none">
            {featured ? "my favourite ♡" : "♡"}
          </span>
        </div>

        <div className="mt-3 px-1 pb-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-rose-deep/70 mb-1.5">
            {featured ? "A moment I keep replaying" : "A little moment"}
          </p>
          <h3 className="font-serif text-xl sm:text-2xl text-ink leading-snug">
            {video.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
            {video.caption}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
