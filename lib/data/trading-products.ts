/**
 * General Trading commodities catalog — 10 items.
 * Each product references i18n keys and an Unsplash image URL.
 */

export type TradingProduct = {
  slug: string;
  nameKey: string;
  descKey: string;
  image: string;
  /** more photos, shown after `image` in the details gallery */
  gallery?: string[];
};

export const tradingProducts: TradingProduct[] = [
  {
    slug: "wheat",
    nameKey: "trading.products.wheat.name",
    descKey: "trading.products.wheat.desc",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80",
    gallery: [
      "/images/trading/wheat-2.webp",
      "/images/trading/wheat-3.webp",
      "/images/trading/wheat-4.webp",
      "/images/trading/wheat-5.webp",
    ],
  },
  {
    slug: "rice",
    nameKey: "trading.products.rice.name",
    descKey: "trading.products.rice.desc",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80",
    gallery: [
      "/images/trading/rice-2.webp",
      "/images/trading/rice-3.webp",
      "/images/trading/rice-4.webp",
      "/images/trading/rice-5.webp",
    ],
  },
  {
    slug: "corn",
    nameKey: "trading.products.corn.name",
    descKey: "trading.products.corn.desc",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=800&q=80",
    gallery: [
      "/images/trading/corn-2.webp",
      "/images/trading/corn-3.webp",
      "/images/trading/corn-4.webp",
    ],
  },
  {
    slug: "freshProduce",
    nameKey: "trading.products.freshProduce.name",
    descKey: "trading.products.freshProduce.desc",
    image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80",
    gallery: [
      "/images/trading/fresh-produce-2.webp",
      "/images/trading/fresh-produce-3.webp",
      "/images/trading/fresh-produce-4.webp",
      "/images/trading/fresh-produce-5.webp",
      "/images/trading/fresh-produce-6.webp",
      "/images/trading/fresh-produce-7.webp",
      "/images/trading/fresh-produce-8.webp",
      "/images/trading/fresh-produce-9.webp",
      "/images/trading/fresh-produce-10.webp",
      "/images/trading/fresh-produce-11.webp",
      "/images/trading/fresh-produce-12.webp",
    ],
  },
  {
    slug: "frozenProduce",
    nameKey: "trading.products.frozenProduce.name",
    descKey: "trading.products.frozenProduce.desc",
    image: "/images/trading/frozen-produce.webp",
    gallery: [
      "/images/trading/frozen-produce-2.webp",
      "/images/trading/frozen-produce-3.webp",
      "/images/trading/frozen-produce-4.webp",
      "/images/trading/frozen-produce-5.webp",
      "/images/trading/frozen-produce-6.webp",
      "/images/trading/frozen-produce-7.webp",
      "/images/trading/frozen-produce-8.webp",
      "/images/trading/frozen-produce-9.webp",
    ],
  },
  {
    slug: "cookingOils",
    nameKey: "trading.products.cookingOils.name",
    descKey: "trading.products.cookingOils.desc",
    image: "/images/trading/cooking-oils.webp",
    gallery: [
      "/images/trading/cooking-oils-2.webp",
      "/images/trading/cooking-oils-3.webp",
      "/images/trading/cooking-oils-4.webp",
      "/images/trading/cooking-oils-5.webp",
      "/images/trading/cooking-oils-6.webp",
      "/images/trading/cooking-oils-7.webp",
      "/images/trading/cooking-oils-8.webp",
      "/images/trading/cooking-oils-9.webp",
      "/images/trading/cooking-oils-10.webp",
      "/images/trading/cooking-oils-11.webp",
      "/images/trading/cooking-oils-12.webp",
    ],
  },
  {
    slug: "iron",
    nameKey: "trading.products.iron.name",
    descKey: "trading.products.iron.desc",
    image: "/images/trading/iron.webp",
    gallery: [
      "/images/trading/iron-2.webp",
      "/images/trading/iron-3.webp",
      "/images/trading/iron-4.webp",
      "/images/trading/iron-5.webp",
      "/images/trading/iron-6.webp",
      "/images/trading/iron-7.webp",
      "/images/trading/iron-8.webp",
      "/images/trading/iron-9.webp",
      "/images/trading/iron-10.webp",
      "/images/trading/iron-11.webp",
      "/images/trading/iron-12.webp",
    ],
  },
  {
    slug: "chemicals",
    nameKey: "trading.products.chemicals.name",
    descKey: "trading.products.chemicals.desc",
    image: "/images/trading/chemicals.webp",
    gallery: [
      "/images/trading/chemicals-2.webp",
      "/images/trading/chemicals-3.webp",
      "/images/trading/chemicals-4.webp",
      "/images/trading/chemicals-5.webp",
      "/images/trading/chemicals-6.webp",
      "/images/trading/chemicals-7.webp",
      "/images/trading/chemicals-8.webp",
      "/images/trading/chemicals-9.webp",
      "/images/trading/chemicals-10.webp",
      "/images/trading/chemicals-11.webp",
      "/images/trading/chemicals-12.webp",
      "/images/trading/chemicals-13.webp",
    ],
  },
  {
    slug: "fabrics",
    nameKey: "trading.products.fabrics.name",
    descKey: "trading.products.fabrics.desc",
    image: "/images/trading/fabrics.webp",
    gallery: [
      "/images/trading/fabrics-2.webp",
      "/images/trading/fabrics-3.webp",
      "/images/trading/fabrics-4.webp",
      "/images/trading/fabrics-5.webp",
    ],
  },
  {
    slug: "clothes",
    nameKey: "trading.products.clothes.name",
    descKey: "trading.products.clothes.desc",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80",
    gallery: [
      "/images/trading/clothes-2.webp",
      "/images/trading/clothes-3.webp",
      "/images/trading/clothes-4.webp",
      "/images/trading/clothes-5.webp",
      "/images/trading/clothes-6.webp",
      "/images/trading/clothes-7.webp",
      "/images/trading/clothes-8.webp",
    ],
  },
];
