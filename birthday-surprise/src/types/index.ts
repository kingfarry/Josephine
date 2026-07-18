export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span?: "normal" | "tall" | "wide";
}
