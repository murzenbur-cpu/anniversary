"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music, Pause, Volume2 } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { MUSIC_PLAY_EVENT, broadcastMusicState } from "@/lib/music";

/**
 * Music player with two modes:
 * - If siteConfig.music.src is set, plays that audio file.
 * - Otherwise, generates a soft romantic melody using the Web Audio API (no external file needed).
 */
export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ stop: () => void } | null>(null);
  const hasSrc = Boolean(siteConfig.music.src);

  useEffect(() => {
    return () => {
      if (nodesRef.current) nodesRef.current.stop();
      if (ctxRef.current) ctxRef.current.close().catch(() => {});
    };
  }, []);

  const startBuiltInMelody = async () => {
    if (!ctxRef.current) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      ctxRef.current = new AC();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") await ctx.resume();

    const master = ctx.createGain();
    master.gain.value = 0.18;
    master.connect(ctx.destination);

    // gentle reverb-like delay
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.28;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.28;
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(master);

    // A sweet, simple melody in a major key (C major / A minor feel)
    // Frequencies for notes (Hz)
    const N: Record<string, number> = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0,
      A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25,
      G3: 196.0, A3: 220.0, E3: 164.81, F3: 174.61,
    };
    const melody: [string, number][] = [
      ["E4", 0.75], ["G4", 0.75], ["A4", 1.0], ["G4", 0.5],
      ["E4", 0.75], ["D4", 0.75], ["C4", 1.5],
      ["D4", 0.75], ["E4", 0.75], ["G4", 1.0], ["A4", 0.5],
      ["C5", 0.75], ["B4", 0.75], ["A4", 1.5],
      ["G4", 0.75], ["E4", 0.75], ["D4", 1.0], ["C4", 0.5],
      ["E4", 0.75], ["G4", 0.75], ["A4", 1.5],
      ["G4", 0.75], ["A4", 0.75], ["C5", 1.0], ["A4", 0.5],
      ["G4", 1.0], ["E4", 1.0], ["D4", 2.0],
    ];
    const bass: [string, number][] = [
      ["C4", 2], ["A3", 2], ["F3", 2], ["G3", 2],
      ["C4", 2], ["A3", 2], ["F3", 2], ["G3", 2],
    ];

    let stopped = false;
    const activeOsc: OscillatorNode[] = [];

    const playNote = (
      freq: number,
      start: number,
      dur: number,
      type: OscillatorType,
      vol: number,
      pan = 0
    ) => {
      if (stopped) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const panner = ctx.createStereoPanner();
      osc.type = type;
      osc.frequency.value = freq;
      panner.pan.value = pan;
      const t0 = start;
      const t1 = start + dur;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.06);
      gain.gain.setValueAtTime(vol, t1 - 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, t1);
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(master);
      panner.connect(delay);
      osc.start(t0);
      osc.stop(t1 + 0.05);
      activeOsc.push(osc);
    };

    const loopLength = melody.reduce((s, [, d]) => s + d, 0) * 0.55;
    const bassLoop = bass.reduce((s, [, d]) => s + d, 0) * 0.55;

    const scheduleLoop = (baseTime: number) => {
      if (stopped) return;
      let t = baseTime;
      for (const [note, dur] of melody) {
        const d = dur * 0.55;
        playNote(N[note], t, d * 0.92, "sine", 0.55, 0.15);
        // soft harmony
        playNote(N[note] * 2, t, d * 0.6, "sine", 0.07, -0.2);
        t += d;
      }
      // bass
      let bt = baseTime;
      const bassRepeats = Math.ceil(loopLength / bassLoop);
      for (let r = 0; r < bassRepeats; r++) {
        for (const [note, dur] of bass) {
          const d = dur * 0.55;
          if (bt < baseTime + loopLength) {
            playNote(N[note] / 2, bt, d * 0.9, "triangle", 0.18, -0.1);
          }
          bt += d;
        }
      }
    };

    let loopIndex = 0;
    const scheduleAhead = () => {
      if (stopped) return;
      const now = ctx.currentTime;
      while (loopIndex < 200) {
        const start = now + 0.05 + loopIndex * loopLength;
        if (start > now + 4) break;
        scheduleLoop(start);
        loopIndex++;
      }
      if (!stopped) {
        timer = window.setTimeout(scheduleAhead, 1500);
      }
    };

    let timer = window.setTimeout(scheduleAhead, 0);
    // kick off immediately
    scheduleLoop(ctx.currentTime + 0.05);
    loopIndex = 1;
    scheduleAhead();

    nodesRef.current = {
      stop: () => {
        stopped = true;
        window.clearTimeout(timer);
        activeOsc.forEach((o) => {
          try { o.stop(); } catch { /* already stopped */ }
        });
        master.disconnect();
      },
    };
  };

  const stopBuiltInMelody = () => {
    if (nodesRef.current) {
      nodesRef.current.stop();
      nodesRef.current = null;
    }
  };

  const start = useCallback(async () => {
    if (hasSrc && audioRef.current) {
      try {
        await audioRef.current.play();
        setPlaying(true);
        broadcastMusicState(true);
      } catch {
        /* ignore */
      }
      return;
    }
    try {
      await startBuiltInMelody();
      setPlaying(true);
      broadcastMusicState(true);
    } catch {
      /* ignore */
    }
  }, [hasSrc]);

  const pause = useCallback(() => {
    if (hasSrc && audioRef.current) audioRef.current.pause();
    else stopBuiltInMelody();
    setPlaying(false);
    broadcastMusicState(false);
  }, [hasSrc]);

  const toggle = async () => {
    if (playing) pause();
    else await start();
  };

  useEffect(() => {
    const handler = () => {
      // Start only on explicit user interaction (never autoplay).
      void start();
    };
    window.addEventListener(MUSIC_PLAY_EVENT, handler);
    return () => window.removeEventListener(MUSIC_PLAY_EVENT, handler);
  }, [start]);

  return (
    <div className="fixed bottom-5 right-5 z-[120]">
      {hasSrc && (
        <audio
          ref={audioRef}
          src={siteConfig.music.src}
          loop
          preload="none"
          onEnded={() => {
            setPlaying(false);
            broadcastMusicState(false);
          }}
        />
      )}
      <button
        onClick={toggle}
        className="group relative flex items-center gap-2 rounded-full bg-white/95 pl-3 pr-4 py-3 text-rose-deep shadow-[0_10px_30px_rgba(212,106,138,0.28)] border border-pink-100 backdrop-blur hover:-translate-y-0.5 transition-all"
        aria-label={playing ? "Pause music" : "Play music"}
        aria-pressed={playing}
        title={playing ? "Pause music" : "Play our song"}
      >
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose to-rose-deep text-white">
          {playing ? <Pause size={16} /> : <Music size={16} />}
          {playing && (
            <span className="absolute inset-0 rounded-full border-2 border-pink-200 animate-ping opacity-40" />
          )}
        </span>
        <span className="flex flex-col items-start leading-none">
          <span className="text-[10px] uppercase tracking-[0.18em] text-ink-soft font-semibold">
            {playing ? "Now playing" : "Play music"}
          </span>
          <span className="text-sm font-bold text-ink mt-0.5">
            {siteConfig.music.title}
          </span>
        </span>
        <Volume2
          size={14}
          className={`ml-1 transition-opacity ${playing ? "opacity-100 text-rose-deep" : "opacity-30"}`}
        />
      </button>
    </div>
  );
}
