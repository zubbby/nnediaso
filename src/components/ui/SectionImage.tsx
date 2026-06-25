import { motion } from "framer-motion";
import type { ImageAsset } from "../../data/images";
import { HealthcareImage } from "./HealthcareImage";

type Props = ImageAsset & {
  className?: string;
  aspect?: "video" | "square" | "portrait" | "wide";
  caption?: string;
};

const aspectClasses = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  wide: "aspect-[21/9]",
};

export function SectionImage({ src, alt, className = "", aspect = "video", caption }: Props) {
  return (
    <motion.figure
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className={`overflow-hidden rounded-2xl shadow-soft ${className}`}
    >
      <div className={`relative ${aspectClasses[aspect]} w-full overflow-hidden`}>
        <HealthcareImage src={src} alt={alt} className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-trustBlue-950/30 to-transparent" />
      </div>
      {caption ? <figcaption className="mt-2 text-xs text-slate-500">{caption}</figcaption> : null}
    </motion.figure>
  );
}
