"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";

type Props = {
  images: string[];
  alt: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/** An image area that opens its photo(s) full screen when clicked. */
export function ZoomButton({ images, alt, className, style, children }: Props) {
  const t = useTranslations("common");
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => setIndex(0)}
        aria-label={`${t("enlargeImage")}: ${alt}`}
        className={cn("cursor-zoom-in", className)}
        style={style}
      >
        {children}
      </button>
      {index !== null && (
        <Lightbox
          images={images}
          index={index}
          alt={alt}
          onIndexChange={setIndex}
          onClose={() => setIndex(null)}
        />
      )}
    </>
  );
}
