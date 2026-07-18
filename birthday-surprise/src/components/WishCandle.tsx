"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Mic, MicOff, PartyPopper } from "lucide-react";

type CandleState = "lit" | "blown";

const MIC_VOLUME_THRESHOLD = 28; // 0-255 scale, tuned for a real "blow" vs ambient noise
const MIC_MIN_STREAK_MS = 350; // require sustained volume to avoid false triggers

function fireConfetti() {
  const colors = ["#D4A657", "#F5D485", "#E8B4BC", "#C9184A"];
  const duration = 2200;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.7 },
      colors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.7 },
      colors,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();

  confetti({
    particleCount: 120,
    spread: 100,
    origin: { y: 0.6 },
    colors,
    startVelocity: 45,
  });
}

export default function WishCandle() {
  const [candleState, setCandleState] = useState<CandleState>("lit");
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [wishMade, setWishMade] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | undefined>(undefined);
  const loudSinceRef = useRef<number | null>(null);

  const blowOutCandle = useCallback(() => {
    setCandleState((s) => (s === "lit" ? "blown" : s));
  }, []);

  const stopMic = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    audioContextRef.current?.close().catch(() => {});
    audioContextRef.current = null;
    analyserRef.current = null;
    streamRef.current = null;
    setMicActive(false);
  }, []);

  const startMic = useCallback(async () => {
    setMicError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const audioContext = new AudioContextClass();
      audioContextRef.current = audioContext;

      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      setMicActive(true);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const checkVolume = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);
        const average =
          dataArray.reduce((sum, v) => sum + v, 0) / dataArray.length;

        if (average > MIC_VOLUME_THRESHOLD) {
          if (loudSinceRef.current === null) {
            loudSinceRef.current = performance.now();
          } else if (
            performance.now() - loudSinceRef.current >
            MIC_MIN_STREAK_MS
          ) {
            blowOutCandle();
            stopMic();
            return;
          }
        } else {
          loudSinceRef.current = null;
        }
        rafRef.current = requestAnimationFrame(checkVolume);
      };
      rafRef.current = requestAnimationFrame(checkVolume);
    } catch {
      setMicError(
        "Couldn't access the microphone — no worries, just click the flame instead."
      );
      setMicActive(false);
    }
  }, [blowOutCandle, stopMic]);

  useEffect(() => {
    return () => {
      stopMic();
    };
  }, [stopMic]);

  const handleMakeWish = () => {
    setWishMade(true);
    fireConfetti();
  };

  return (
    <section className="relative z-10 mx-auto max-w-xl px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
      >
        <p className="mb-2 font-body text-xs uppercase tracking-[0.35em] text-gold">
          Make it count
        </p>
        <h2 className="mb-10 font-display text-3xl text-cream sm:text-4xl">
          Blow out the candle
        </h2>

        {/* Candle */}
        <div className="relative mx-auto mb-10 h-40 w-16">
          <div className="absolute bottom-0 left-1/2 h-28 w-10 -translate-x-1/2 rounded-t-sm bg-gradient-to-b from-cream to-cream-dim shadow-inner" />
          <div className="absolute bottom-28 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-espresso" />
          {candleState === "lit" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute bottom-[7.5rem] left-1/2 -translate-x-1/2"
            >
              <div className="h-6 w-3 origin-bottom animate-flicker rounded-full bg-gradient-to-t from-rose-deep via-gold to-gold-light blur-[0.5px]" />
              <div className="absolute inset-x-0 -top-2 mx-auto h-3 w-1.5 rounded-full bg-gold-light/60 blur-[3px]" />
            </motion.div>
          )}
          {candleState === "blown" && (
            <motion.div
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 0.5, 0], y: -30 }}
              transition={{ duration: 1.4 }}
              className="absolute bottom-[7.5rem] left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-cream-dim/40 blur-sm"
            />
          )}
        </div>

        {candleState === "lit" ? (
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={blowOutCandle}
                className="rounded-full border border-gold/40 bg-espresso-light/60 px-6 py-2.5 font-body text-sm text-cream transition-colors hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                Click to blow it out
              </button>
              <button
                onClick={micActive ? stopMic : startMic}
                className="flex items-center gap-2 rounded-full border border-rose-deep/40 bg-rose-wine/20 px-6 py-2.5 font-body text-sm text-cream transition-colors hover:bg-rose-wine/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-deep"
                aria-pressed={micActive}
              >
                {micActive ? <Mic size={16} className="animate-pulse" /> : <MicOff size={16} />}
                {micActive ? "Listening... blow now" : "Or use your breath"}
              </button>
            </div>
            {micError && (
              <p className="max-w-xs font-body text-xs text-rose-deep">{micError}</p>
            )}
          </div>
        ) : !wishMade ? (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleMakeWish}
            className="inline-flex items-center gap-2 rounded-full bg-gold-rose-gradient px-8 py-3 font-body text-sm font-medium text-espresso shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream"
          >
            <PartyPopper size={18} />
            Make a Wish
          </motion.button>
        ) : (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-display text-xl italic text-rose-deep"
          >
            Whatever you wished for — I hope it comes true. 🎉
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
