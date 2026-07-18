"use client";

import { useMemo } from "react";

interface Petal {
  id: number;
  left: string;
  size: number;
  delay: string;
  duration: string;
  drift: string;
  rotate: string;
}

function PetalShape({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size * 0.85}
      viewBox="0 0 40 34"
      style={{ transform: "var(--rotate, rotate(0deg))" }}
    >
      <path
        d="M20 2C28 2 36 10 36 18C36 26 28 32 20 32C12 32 4 26 4 18C4 10 12 2 20 2Z"
        fill="url(#petalGradient)"
        opacity="0.85"
      />
      <defs>
        <linearGradient id="petalGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8B4BC" />
          <stop offset="100%" stopColor="#C9184A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Slow, sparse falling rose petals. Kept intentionally sparse (10 petals,
 * long durations) so it reads as ambient atmosphere rather than a blizzard.
 */
export default function RosePetals() {
  const petals = useMemo<Petal[]>(() => {
    return Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      left: `${(i * 9.7 + 3) % 100}%`,
      size: 14 + ((i * 5) % 12),
      delay: `${i * 1.8}s`,
      duration: `${14 + (i % 6) * 2}s`,
      drift: `${(i % 2 === 0 ? 1 : -1) * (30 + (i % 3) * 20)}px`,
      rotate: `rotate(${(i * 37) % 360}deg)`,
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden motion-reduce:hidden"
    >
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute top-0 animate-petal-fall"
          style={
            {
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              "--drift": p.drift,
              "--rotate": p.rotate,
            } as React.CSSProperties
          }
        >
          <PetalShape size={p.size} />
        </div>
      ))}
    </div>
  );
}
