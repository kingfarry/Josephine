"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GALLERY_PHOTOS } from "@/lib/site-config";

function spanClasses(span?: "normal" | "tall" | "wide") {
  switch (span) {
    case "tall":
      return "sm:row-span-2";
    case "wide":
      return "sm:col-span-2";
    default:
      return "";
  }
}

export default function PhotoGallery() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mb-12 text-center"
      >
        <p className="mb-2 font-body text-xs uppercase tracking-[0.35em] text-gold">
          Our story, so far
        </p>
        <h2 className="font-display text-3xl text-cream sm:text-4xl">
          Us, in pictures
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 [grid-auto-rows:180px]">
        {GALLERY_PHOTOS.map((photo, i) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.08 }}
            className={`group relative overflow-hidden rounded-xl border border-gold/15 ${spanClasses(
              photo.span
            )}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              priority={i < 3}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
            <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="font-display text-sm italic text-cream sm:text-base">
                {photo.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-6 text-center font-body text-xs italic text-cream-dim/60">
        Swap the placeholder images in /public/images with real photos, anytime.
      </p>
    </section>
  );
}
