"use client";

type Heart = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  emoji: string;
  opacity: number;
};

const EMOJIS = ["❤", "💗", "💕", "🌸", "✨", "♪"];

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(1228);
const HEARTS: Heart[] = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: rand() * 100,
  size: 14 + rand() * 20,
  duration: 14 + rand() * 16,
  delay: rand() * 18,
  drift: (rand() - 0.5) * 80,
  emoji: EMOJIS[Math.floor(rand() * EMOJIS.length)],
  opacity: 0.25 + rand() * 0.35,
}));

export default function FloatingHearts() {
  const hearts = HEARTS;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute bottom-[-40px]"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            opacity: h.opacity,
            animation: `floatUp ${h.duration}s linear ${h.delay}s infinite`,
            filter: "blur(0.2px)",
          }}
        >
          <span
            style={{
              display: "inline-block",
              marginLeft: `${h.drift * 0.3}px`,
            }}
          >
            {h.emoji}
          </span>
        </span>
      ))}
    </div>
  );
}
