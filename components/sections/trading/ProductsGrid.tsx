"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CatalogCard } from "@/components/sections/CatalogCard";
import { ProductModal } from "@/components/ui/ProductModal";
import { tradingProducts, type TradingProduct } from "@/lib/data/trading-products";
import { Plus } from "lucide-react";

/**
 * 10 commodity cards in the same layout as the Wood Products grid,
 * plus an "And more" card that completes the last row.
 */
export function TradingProductsGrid() {
  const t = useTranslations();
  const tGrid = useTranslations("trading.grid");
  const tMore = useTranslations("trading.andMore");
  const tCommon = useTranslations("common");
  const [selected, setSelected] = useState<TradingProduct | null>(null);

  const getTranslations = (p: TradingProduct) => ({
    name: t(p.nameKey),
    desc: t(p.descKey),
  });

  return (
    <section className="bg-offwhite px-5 py-16 md:px-20 md:py-20">
      <div className="mx-auto max-w-content">
        <SectionHeader eyebrow={tGrid("eyebrow")} title={tGrid("title")} align="center" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {tradingProducts.map((product) => (
            <CatalogCard
              key={product.slug}
              {...getTranslations(product)}
              image={product.image}
              gallery={product.gallery}
              imageFit="cover"
              detailsLabel={tCommon("moreDetails")}
              photoPendingLabel={tCommon("photoPending")}
              onDetails={() => setSelected(product)}
            />
          ))}

          {/* "And more" card spanning 2 columns */}
          <div className="flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-forest to-charcoal p-10 text-center text-white md:col-span-2">
            <div>
              <Plus
                className="mx-auto mb-3 h-10 w-10 text-gold"
                aria-hidden="true"
              />
              <h3
                className="mb-2 text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {tMore("title")}
              </h3>
              <p className="text-sm text-white/75">{tMore("text")}</p>
            </div>
          </div>
        </div>
      </div>

      <ProductModal
        product={selected}
        translations={selected ? getTranslations(selected) : null}
        whatsappLabel={tCommon("contactWhatsapp")}
        emailLabel={tCommon("contactEmail")}
        photoPendingLabel={tCommon("photoPending")}
        emailHref="/contact"
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
