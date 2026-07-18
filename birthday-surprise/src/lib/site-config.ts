import type { GalleryPhoto } from "@/types";

/**
 * ============================================================
 *  EVERYTHING YOU'LL WANT TO EDIT LIVES IN THIS FILE.
 *  Search for "EDIT ME" to jump between the important bits.
 * ============================================================
 */

// EDIT ME — her name, used everywhere on the site
export const HER_NAME = "Josephine";

// EDIT ME — your name / sign-off, used on the love letter
export const YOUR_NAME = "Me";

// EDIT ME — birthday headline copy
export const BIRTHDAY_TYPEWRITER_LINES = [
  `Happy Birthday, ${HER_NAME}.`,
  "Today the whole world gets to celebrate",
  "the exact bestie I celebrate every single day —",
  "you.",
];

// EDIT ME — hidden message revealed on hover/tap of the hero
export const HIDDEN_HOVER_MESSAGE =
  "Psst — you found it. Love you more than golden hour light and quiet mornings combined, bestie.";

// EDIT ME — gallery photos. Replace src with real photos in /public/images/
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "photo-1",
    src: "/images/placeholder-1.svg",
    alt: `A favorite memory with ${HER_NAME}`,
    caption: "The day everything felt like it clicked into place, bestie",
    span: "tall",
  },
  {
    id: "photo-2",
    src: "/images/placeholder-2.svg",
    alt: `${HER_NAME} laughing`,
    caption: "That laugh. I'd chase it anywhere.",
  },
  {
    id: "photo-3",
    src: "/images/placeholder-3.svg",
    alt: "A quiet moment together",
    caption: "Quiet Sunday, loud love",
  },
  {
    id: "photo-4",
    src: "/images/placeholder-4.svg",
    alt: "A trip we took",
    caption: "Everywhere is better with my bestie in the photo",
    span: "wide",
  },
  {
    id: "photo-5",
    src: "/images/placeholder-5.svg",
    alt: "Us, close",
    caption: "This one lives on my desk",
  },
  {
    id: "photo-6",
    src: "/images/placeholder-6.svg",
    alt: "A celebration together",
    caption: "Every year with you outshines the last, love",
  },
];

// EDIT ME — the love letter content
export const LOVE_LETTER = {
  greeting: `My favorite bestie, ${HER_NAME},`,
  paragraphs: [
    `I've rewritten this letter more times than I'll admit, because nothing feels big enough for what I'm trying to say. So I'll just say it plainly: you are the best thing that has happened to me, and I don't think I'll ever get used to how lucky that makes me.`,
    `You make ordinary days feel like they're worth remembering. You make hard days feel survivable. And on days like today, I want to shout from every rooftop that you exist, and that somehow, impossibly, you're my bestie.`,
    `Happy birthday, love. Here's to every year I get to love you harder than the last.`,
  ],
  signOff: "Always yours,",
  from: YOUR_NAME,
};

// EDIT ME — background music track. Plays automatically on her first tap/
// click/scroll (no button — see MusicToggle.tsx). Currently points at
// /public/audio/love-song.mp3, which is populated.
export const BACKGROUND_MUSIC_SRC = "/audio/love-song.mp3";
