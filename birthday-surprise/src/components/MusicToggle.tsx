"use client";

import { useEffect, useRef } from "react";
import { BACKGROUND_MUSIC_SRC } from "@/lib/site-config";

/**
 * Starts background music on her first interaction with the page — no
 * visible button, nothing to find or toggle. This exists because browsers
 * block audio-with-sound from autoplaying on page load without a user
 * gesture first; there's no way around that from code. Listening for the
 * first tap/click/keypress/scroll anywhere on the page is the closest thing
 * to "it just plays" that actually works across browsers.
 */
export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(BACKGROUND_MUSIC_SRC);
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      audio.play().catch(() => {
        // If it fails (e.g. no file present, or a stricter browser policy),
        // just stay silent — nothing else on the page depends on this.
        startedRef.current = false;
      });
    };

    // Any of these count as "she's interacting with the page now"
    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "keydown",
      "touchstart",
      "wheel",
      "scroll",
    ];
    events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));

    return () => {
      events.forEach((e) => window.removeEventListener(e, start));
      audio.pause();
      audio.src = "";
    };
  }, []);

  // Renders nothing — no toggle button, no visible UI.
  return null;
}
