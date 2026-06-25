import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { HealthcareImage } from "./HealthcareImage";

type Props = {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
  children?: ReactNode;
  image?: { src: string; alt: string };
};

export function BentoTile({ title, description, icon: Icon, className = "", children, image }: Props) {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.25 }}
      className={`gradient-ring ${className}`}
    >
      <div className="h-full overflow-hidden rounded-2xl bg-white/90 shadow-soft backdrop-blur">
        {image ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <HealthcareImage src={image.src} alt={image.alt} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-trustBlue-950/50 to-transparent" />
          </div>
        ) : null}
        <div className="p-6">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-trustBlue-700 to-emeraldSoft-600 text-white shadow-glow">
            <Icon className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-trustBlue-900">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-700">{description}</p>
          {children}
        </div>
      </div>
    </motion.article>
  );
}
