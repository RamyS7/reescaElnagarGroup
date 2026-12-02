import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ZoomButton } from "@/components/ui/ZoomButton";

type Props = {
  name: string;
  desc: string;
  image?: string;
  gallery?: string[];
  /** "contain" shows the whole photo; "cover" fills the image area */
  imageFit?: "contain" | "cover";
  detailsLabel: string;
  photoPendingLabel: string;
  onDetails: () => void;
};

/**
 * Horizontal product card (1/3 image + 2/3 content) shared by the
 * Wood Products and General Trading grids.
 */
export function CatalogCard({
  name,
  desc,
  image,
  gallery = [],
  imageFit = "contain",
  detailsLabel,
  photoPendingLabel,
  onDetails,
}: Props) {
  return (
    <article className="flex overflow-hidden rounded-xl border border-taupe bg-white shadow-card transition hover:-translate-y-0.5 hover:border-gold hover:shadow-card-hover">
      {/* Image — 1/3 */}
      <div className="relative w-1/3 shrink-0 bg-cream">
        {image ? (
          <ZoomButton images={[image, ...gallery]} alt={name} className="absolute inset-0">
            <Image
              src={image}
              alt={name}
              fill
              // "cover" crops wide photos, so it needs a wider source than the slot
              sizes={
                imageFit === "cover"
                  ? "(max-width: 768px) 66vw, 400px"
                  : "(max-width: 768px) 33vw, 200px"
              }
              className={imageFit === "cover" ? "object-cover" : "object-contain p-3"}
            />
          </ZoomButton>
        ) : (
          <div className="flex h-full min-h-[140px] items-center justify-center bg-taupe p-3 text-center text-xs text-earth">
            {photoPendingLabel}
          </div>
        )}
      </div>

      {/* Content — 2/3 */}
      <div className="flex flex-1 flex-col p-5">
        <h3
          className="text-lg font-bold text-charcoal md:text-xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-earth">{desc}</p>

        <div className="mt-auto pt-4">
          <button
            onClick={onDetails}
            className="inline-flex items-center gap-1.5 rounded-lg bg-cream px-4 py-2 text-[13px] font-semibold text-forest transition hover:bg-gold hover:text-charcoal"
          >
            {detailsLabel}
            <ArrowRight className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
