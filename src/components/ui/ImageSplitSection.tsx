import type { ReactNode } from "react";
import { AnimatedReveal } from "./AnimatedReveal";
import { SectionImage } from "./SectionImage";
import type { ImageAsset } from "../../data/images";

type Props = {
  image: ImageAsset;
  children: ReactNode;
  reverse?: boolean;
  imageAspect?: "video" | "square" | "portrait" | "wide";
};

export function ImageSplitSection({ image, children, reverse = false, imageAspect = "video" }: Props) {
  return (
    <AnimatedReveal>
      <div
        className={`grid items-center gap-6 lg:grid-cols-2 lg:gap-10 ${
          reverse ? "lg:[&>figure]:order-2" : ""
        }`}
      >
        <SectionImage {...image} aspect={imageAspect} />
        <div>{children}</div>
      </div>
    </AnimatedReveal>
  );
}
