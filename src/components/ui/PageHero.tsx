import type { ReactNode } from "react";
import { HealthcareImage } from "./HealthcareImage";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  backgroundImage?: string;
  imageAlt?: string;
  tall?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  backgroundImage,
  imageAlt = "",
  tall = false,
}: Props) {
  return (
    <section
      className={`page-hero relative overflow-hidden rounded-[2rem] border border-white/15 text-white shadow-premium ${
        tall ? "min-h-[88vh]" : "min-h-[55vh]"
      }`}
    >
      {backgroundImage ? (
        <>
          <HealthcareImage
            src={backgroundImage}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
          />
          <div className="page-hero-overlay-image absolute inset-0" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-trustBlue-950 via-trustBlue-900 to-trustBlue-700" />
      )}
      <div className="page-hero-overlay absolute inset-0" />

      <div className={`relative z-10 px-6 py-16 md:px-12 md:py-20 ${tall ? "flex min-h-[88vh] items-center" : ""}`}>
        <div className="mx-auto w-full max-w-4xl">
          {eyebrow ? <p className="hero-badge mb-5">{eyebrow}</p> : null}
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">{title}</h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-100 md:text-lg">{description}</p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
