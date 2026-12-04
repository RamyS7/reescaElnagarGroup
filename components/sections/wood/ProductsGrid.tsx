"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CatalogCard } from "@/components/sections/CatalogCard";
import { ProductModal } from "@/components/ui/ProductModal";
import { woodProducts, type WoodProduct } from "@/lib/data/wood-products";

/**
 * 10 wood-product horizontal cards (1/3 image + 2/3 content)
 * matching PowerPoint slides 3–8, with modal detail view.
 */
export function WoodProductsGrid() {
  const t = useTranslations();
  const tGrid = useTranslations("wood.products");
  const tCommon = useTranslations("common");
  const [selected, setSelected] = useState<WoodProduct | null>(null);

  const getTranslations = (p: WoodProduct) => ({
    name: t(p.nameKey),
    desc: p.descKey ? t(p.descKey) : "",
  });

  return (
    <section className="bg-cream px-5 py-20 md:px-20 md:py-24">
      <div className="mx-auto max-w-content">
        <SectionHeader eyebrow={tGrid("eyebrow")} title={tGrid("title")} align="center" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {woodProducts.map((product) => {
            const tr = getTranslations(product);
            return (
              <CatalogCard
                key={product.slug}
                name={tr.name}
                desc={tr.desc}
                image={product.image}
                imageFit="cover"
                detailsLabel={tCommon("moreDetails")}
                photoPendingLabel={tCommon("photoPending")}
                onDetails={() => setSelected(product)}
              />
            );
          })}
        </div>
      </div>

      <ProductModal
        product={selected}
        translations={selected ? getTranslations(selected) : null}
        whatsappLabel={tCommon("contactWhatsapp")}
        emailLabel={tCommon("contactEmail")}
        photoPendingLabel={tCommon("photoPending")}
        emailHref="/contact"
        zoomable
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
