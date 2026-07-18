"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HER_NAME, BIRTHDAY_TYPEWRITER_LINES, HIDDEN_HOVER_MESSAGE } from "@/lib/site-config";

const TYPE_SPEED_MS = 45;
const LINE_PAUSE_MS = 700;

export default function TypewriterHero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showHidden, setShowHidden] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIndex >= BIRTHDAY_TYPEWRITER_LINES.length) {
      setDone(true);
      return;
    }
    const currentLine = BIRTHDAY_TYPEWRITER_LINES[lineIndex];

    if (charIndex < currentLine.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), TYPE_SPEED_MS);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, LINE_PAUSE_MS);
    return () => clearTimeout(t);
  }, [charIndex, lineIndex]);

  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mb-4 font-body text-xs uppercase tracking-[0.35em] text-gold"
      >
        A little something for {HER_NAME}
      </motion.p>

      <div
        className="group relative max-w-3xl cursor-default select-none"
        onMouseEnter={() => setShowHidden(true)}
        onMouseLeave={() => setShowHidden(false)}
        onClick={() => setShowHidden((s) => !s)}
        role="button"
        tabIndex={0}
        aria-label="Reveal a hidden message"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setShowHidden((s) => !s);
        }}
      >
        <h1 className="min-h-[10rem] font-display text-4xl leading-tight text-cream sm:text-5xl md:min-h-[8rem] md:text-6xl">
          {BIRTHDAY_TYPEWRITER_LINES.slice(0, lineIndex).map((line, i) => (
            <span key={i} className="block bg-gold-shimmer bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer-text">
              {line}
            </span>
          ))}
          {lineIndex < BIRTHDAY_TYPEWRITER_LINES.length && (
            <span className="block text-cream">
              {BIRTHDAY_TYPEWRITER_LINES[lineIndex].slice(0, charIndex)}
              <span className="ml-1 inline-block h-[0.9em] w-[2px] animate-pulse bg-gold-light align-middle" />
            </span>
          )}
        </h1>

        {done && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: showHidden ? 1 : 0.35 }}
            transition={{ duration: 0.5 }}
            className="mt-6 flex items-center justify-center gap-2"
          >
            <span className="h-px w-8 bg-gold/40" />
            <p className="font-body text-xs italic tracking-wide text-rose">
              {showHidden ? "hover to keep reading..." : "hover here"}
            </p>
            <span className="h-px w-8 bg-gold/40" />
          </motion.div>
        )}

        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={
            showHidden
              ? { opacity: 1, height: "auto", marginTop: 16 }
              : { opacity: 0, height: 0, marginTop: 0 }
          }
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="overflow-hidden font-display text-lg italic text-rose-deep sm:text-xl"
        >
          &ldquo;{HIDDEN_HOVER_MESSAGE}&rdquo;
        </motion.p>
      </div>
    </div>
  );
}
