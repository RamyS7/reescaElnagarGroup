"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Props = {
  images: string[];
  index: number;
  alt: string;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

const roundButton =
  "flex h-11 w-11 items-center justify-center rounded-full bg-charcoal/80 text-white transition hover:bg-charcoal";

/**
 * Full-screen image viewer. Closes with X, Escape or a click on the image;
 * navigates with the arrows, the keyboard or a swipe.
 */
export function Lightbox({ images, index, alt, onIndexChange, onClose }: Props) {
  const t = useTranslations("common");
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const many = images.length > 1;

  const step = (by: number) =>
    onIndexChange((index + by + images.length) % images.length);

  // Lock scroll and move focus in; undo both on close
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, []);

  // Capture phase, so a product modal underneath doesn't also react to the key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (many && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        const forward = (e.key === "ArrowRight") !== (document.documentElement.dir === "rtl");
        step(forward ? 1 : -1);
      } else if (e.key === "Tab" && dialogRef.current) {
        e.preventDefault();
        e.stopPropagation();
        const buttons = [...dialogRef.current.querySelectorAll("button")];
        const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const next = e.shiftKey ? (at <= 0 ? buttons.length : at) - 1 : (at + 1) % buttons.length;
        buttons[next].focus();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  const onTouchEnd = (x: number) => {
    if (touchX.current === null || !many) return;
    const moved = x - touchX.current;
    touchX.current = null;
    if (Math.abs(moved) < 50) return;
    const forward = moved < 0 !== (document.documentElement.dir === "rtl");
    step(forward ? 1 : -1);
  };

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[110] flex flex-col bg-black/90"
      onClick={onClose}
      onTouchStart={(e) => {
        touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
      }}
      onTouchEnd={(e) => onTouchEnd(e.changedTouches[0].clientX)}
    >
      <div className="relative m-4 flex-1 cursor-zoom-out md:m-10">
        <Image
          key={images[index]}
          src={images[index]}
          alt={alt}
          fill
          sizes="100vw"
          className="object-contain"
        />
      </div>

      {many && (
        <div className="pb-5 text-center text-sm text-white" aria-live="polite" dir="ltr">
          {index + 1} / {images.length}
        </div>
      )}

      <div onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t("close")}
          className={`${roundButton} absolute end-4 top-4`}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        {many && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={t("previousImage")}
              className={`${roundButton} absolute start-4 top-1/2 -translate-y-1/2`}
            >
              <ChevronLeft className="h-6 w-6 rtl-flip" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={t("nextImage")}
              className={`${roundButton} absolute end-4 top-1/2 -translate-y-1/2`}
            >
              <ChevronRight className="h-6 w-6 rtl-flip" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
