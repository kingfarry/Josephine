import AmbientFloaters from "@/components/AmbientFloaters";
import RosePetals from "@/components/RosePetals";
import CursorTrail from "@/components/CursorTrail";
import MusicToggle from "@/components/MusicToggle";
import TypewriterHero from "@/components/TypewriterHero";
import PhotoGallery from "@/components/PhotoGallery";
import LoveLetter from "@/components/LoveLetter";
import WishCandle from "@/components/WishCandle";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-espresso bg-candlelit-radial">
      {/* Ambient decorative layers — behind all content */}
      <AmbientFloaters />
      <RosePetals />
      <CursorTrail />

      {/* Background music — starts on first interaction, no visible control */}
      <MusicToggle />

      {/* Content sections, in order */}
      <TypewriterHero />

      <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <PhotoGallery />

      <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <LoveLetter />

      <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <WishCandle />

      <footer className="relative z-10 py-12 text-center">
        <p className="font-display text-sm italic text-cream-dim/50">
          made with love, for my bestie who has all of mine
        </p>
      </footer>
    </main>
  );
}
