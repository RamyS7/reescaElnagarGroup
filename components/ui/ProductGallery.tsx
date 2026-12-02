"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";

const arrowButton =
  "absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal/80 text-white transition hover:bg-charcoal";

/**
 * Large photo with a scrollable thumbnail strip. Clicking any photo opens it
 * full screen; the arrows and the strip only appear with 2+ photos.
 */
export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const t = useTranslations("common");
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const many = images.length > 1;

  const step = (by: number) => setIndex((i) => (i + by + images.length) % images.length);

  // Keep the active thumbnail in view without scrolling the modal itself
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!strip || !thumb) return;
    const s = strip.getBoundingClientRect();
    const b = thumb.getBoundingClientRect();
    strip.scrollBy({ left: b.left + b.width / 2 - (s.left + s.width / 2), behavior: "smooth" });
  }, [index]);

  return (
    <div className="shrink-0">
      <div className="relative h-60 bg-cream md:h-80">
        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label={`${t("enlargeImage")}: ${alt}`}
          className="absolute inset-0 cursor-zoom-in"
        >
          <Image
            key={images[index]}
            src={images[index]}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-contain p-4"
          />
          <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-lg bg-charcoal/80 px-2.5 py-1 text-xs text-white">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            {t("clickToEnlarge")}
          </span>
        </button>
        {many && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={t("previousImage")}
              className={cn(arrowButton, "start-3")}
            >
              <ChevronLeft className="h-5 w-5 rtl-flip" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={t("nextImage")}
              className={cn(arrowButton, "end-3")}
            >
              <ChevronRight className="h-5 w-5 rtl-flip" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {many && (
        <div ref={stripRef} className="overflow-x-auto px-4 pb-2 pt-3">
          <div className="mx-auto flex w-max gap-2">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => {
                  setIndex(i);
                  setZoomed(true);
                }}
                aria-label={`${t("enlargeImage")} ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "relative h-16 w-20 shrink-0 cursor-zoom-in overflow-hidden rounded-lg border-2 transition",
                  i === index ? "border-gold" : "border-taupe hover:border-gold",
                )}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {zoomed && (
        <Lightbox
          images={images}
          index={index}
          alt={alt}
          onIndexChange={setIndex}
          onClose={() => setZoomed(false)}
        />
      )}
    </div>
  );
}
