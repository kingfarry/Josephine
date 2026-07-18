"use client";

import { useMemo } from "react";
import { Heart, Sparkles } from "lucide-react";

interface Floater {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
  kind: "heart" | "sparkle";
}

/**
 * Ambient, low-opacity hearts + sparkles scattered down the full page
 * (not just one viewport band) so they appear near every section as the
 * page is scrolled. Purely decorative — aria-hidden, pointer-events
 * disabled, respects prefers-reduced-motion via motion-reduce:animate-none.
 * Count is scaled up slightly (28 vs. the original 16) since they now
 * spread across a much taller area — otherwise density thins out visibly.
 */
export default function AmbientFloaters() {
  const floaters = useMemo<Floater[]>(() => {
    return Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      left: `${(i * 13.1 + 3) % 100}%`,
      top: `${(i * 17.3 + 4) % 100}%`,
      size: 12 + ((i * 7) % 18),
      delay: `${(i * 0.6) % 8}s`,
      duration: `${6 + (i % 5)}s`,
      opacity: 0.15 + ((i % 4) * 0.08),
      kind: i % 3 === 0 ? "sparkle" : "heart",
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {floaters.map((f) => (
        <div
          key={f.id}
          className="absolute motion-reduce:animate-none animate-float"
          style={{
            left: f.left,
            top: f.top,
            animationDelay: f.delay,
            animationDuration: f.duration,
            opacity: f.opacity,
          }}
        >
          {f.kind === "heart" ? (
            <Heart
              size={f.size}
              className="fill-rose text-rose"
              strokeWidth={1}
            />
          ) : (
            <Sparkles
              size={f.size}
              className="fill-gold-light text-gold-light animate-sparkle motion-reduce:animate-none"
              strokeWidth={1}
            />
          )}
        </div>
      ))}
    </div>
  );
}
