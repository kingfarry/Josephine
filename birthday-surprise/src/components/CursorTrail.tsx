"use client";

import { useEffect, useRef } from "react";

interface TrailParticle {
  el: HTMLDivElement;
  life: number;
}

/**
 * Golden glitter cursor trail. Pure DOM/rAF implementation (no external
 * dependency) so it stays cheap. Disabled entirely on touch-only devices
 * (no mouse to trail) and respects prefers-reduced-motion.
 */
export default function CursorTrail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<TrailParticle[]>([]);
  const rafRef = useRef<number | undefined>(undefined);
  const lastSpawnRef = useRef(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchOnly = window.matchMedia("(hover: none)").matches;
    if (prefersReducedMotion || isTouchOnly) return;

    const container = containerRef.current;
    if (!container) return;

    function spawnParticle(x: number, y: number) {
      const el = document.createElement("div");
      const size = 3 + Math.random() * 4;
      const hue = Math.random() > 0.5 ? "#F5D485" : "#E8B4BC";
      el.style.position = "absolute";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.borderRadius = "50%";
      el.style.background = hue;
      el.style.boxShadow = `0 0 ${size * 2}px ${hue}`;
      el.style.pointerEvents = "none";
      el.style.willChange = "transform, opacity";
      container!.appendChild(el);
      particlesRef.current.push({ el, life: 1 });
    }

    function handlePointerMove(e: PointerEvent) {
      const now = performance.now();
      // Throttle spawns so we don't flood the DOM
      if (now - lastSpawnRef.current < 40) return;
      lastSpawnRef.current = now;
      spawnParticle(e.clientX, e.clientY);
    }

    function tick() {
      particlesRef.current = particlesRef.current.filter((p) => {
        p.life -= 0.03;
        if (p.life <= 0) {
          p.el.remove();
          return false;
        }
        p.el.style.opacity = String(p.life);
        p.el.style.transform = `translateY(${(1 - p.life) * -16}px) scale(${p.life})`;
        return true;
      });
      rafRef.current = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", handlePointerMove);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      particlesRef.current.forEach((p) => p.el.remove());
      particlesRef.current = [];
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    />
  );
}
