"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LOVE_LETTER } from "@/lib/site-config";

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [isBreaking, setIsBreaking] = useState(false);

  const handleOpen = () => {
    if (isOpen || isBreaking) return;
    setIsBreaking(true);
    setTimeout(() => {
      setIsOpen(true);
    }, 550);
  };

  return (
    <section className="relative z-10 mx-auto max-w-2xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mb-12 text-center"
      >
        <p className="mb-2 font-body text-xs uppercase tracking-[0.35em] text-gold">
          Sealed with a kiss
        </p>
        <h2 className="font-display text-3xl text-cream sm:text-4xl">
          A letter, just for you
        </h2>
      </motion.div>

      <div className="relative mx-auto max-w-md">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="envelope"
              onClick={handleOpen}
              exit={{ opacity: 0, scale: 0.92, y: -12 }}
              transition={{ duration: 0.45 }}
              aria-label="Open the love letter"
              className="group relative block w-full rounded-sm border border-gold/25 bg-gradient-to-br from-espresso-light to-espresso p-10 text-left shadow-2xl transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:p-14"
            >
              {/* envelope flap */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 origin-top border-b border-gold/20"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 90%)",
                  background:
                    "linear-gradient(160deg, rgba(212,166,87,0.12), transparent 70%)",
                }}
              />
              <p className="relative font-display text-lg italic text-cream-dim sm:text-xl">
                For {LOVE_LETTER.greeting.replace(",", "")}...
              </p>
              <p className="relative mt-3 font-body text-xs uppercase tracking-[0.3em] text-gold/70">
                tap the seal to open
              </p>

              {/* wax seal */}
              <div className="relative mt-8 flex justify-center">
                <div
                  className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-rose-deep/60 bg-gradient-to-br from-rose-deep to-rose-wine shadow-[0_0_25px_rgba(201,24,74,0.4)] transition-transform group-hover:scale-105 ${
                    isBreaking ? "animate-seal-crack" : ""
                  }`}
                >
                  <span className="font-display text-xl text-cream">♥</span>
                </div>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative rounded-sm border border-gold/25 bg-cream p-8 text-espresso shadow-2xl sm:p-12"
            >
              <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:repeating-linear-gradient(0deg,#0F0A08_0px,#0F0A08_1px,transparent_1px,transparent_28px)]" />
              <p className="relative font-display text-xl italic text-rose-wine">
                {LOVE_LETTER.greeting}
              </p>
              <div className="relative mt-5 space-y-4">
                {LOVE_LETTER.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.25 }}
                    className="font-display text-base leading-relaxed text-espresso-lighter sm:text-lg"
                  >
                    {p}
                  </motion.p>
                ))}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                  className="pt-2"
                >
                  <p className="font-display italic text-rose-wine">
                    {LOVE_LETTER.signOff}
                  </p>
                  <p className="font-display text-lg text-rose-wine">
                    {LOVE_LETTER.from}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
