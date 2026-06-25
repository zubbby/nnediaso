import type { ImgHTMLAttributes } from "react";
import { fallbackImage } from "../../data/images";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  fallbackSrc?: string;
};

export function HealthcareImage({ src, alt, onError, fallbackSrc = fallbackImage.src, ...props }: Props) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={(event) => {
        if (event.currentTarget.src !== fallbackSrc) {
          event.currentTarget.src = fallbackSrc;
        }
        onError?.(event);
      }}
      {...props}
    />
  );
}
