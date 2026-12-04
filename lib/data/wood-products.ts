/**
 * Wood Products catalog — 10 items (6 from PowerPoint slides 3–8 + MDF,
 * Blockboard, OSB and Birch Logs). Each product references i18n keys and a
 * local image; `image` is omitted while a product photograph is pending.
 */

export type WoodProduct = {
  slug: string;
  nameKey: string;
  /** omitted when the product shows photos only, without a description */
  descKey?: string;
  /** omitted while the product photograph is pending */
  image?: string;
  /** more photos, shown after `image` in the details gallery */
  gallery?: string[];
  applications: [string, string]; // i18n keys
  discussKey: string; // i18n key for the "discuss" text
};

export const woodProducts: WoodProduct[] = [
  {
    slug: "panels",
    nameKey: "products.panels.name",
    descKey: "products.panels.desc",
    image: "/images/products/panels.webp",
    gallery: [
      "/images/products/panels-2.webp",
      "/images/products/panels-3.webp",
      "/images/products/panels-4.webp",
    ],
    applications: [
      "products.panels.app1",
      "products.panels.app2",
    ],
    discussKey: "products.panels.discuss",
  },
  {
    slug: "birchPlywood",
    nameKey: "products.birchPlywood.name",
    image: "/images/products/birch-plywood.webp",
    gallery: [
      "/images/products/birch-plywood-2.webp",
      "/images/products/birch-plywood-3.webp",
      "/images/products/birch-plywood-4.webp",
      "/images/products/birch-plywood-5.webp",
      "/images/products/birch-plywood-6.webp",
    ],
    applications: [
      "products.birchPlywood.app1",
      "products.birchPlywood.app2",
    ],
    discussKey: "products.birchPlywood.discuss",
  },
  {
    slug: "hardwood",
    nameKey: "products.hardwood.name",
    descKey: "products.hardwood.desc",
    image: "/images/products/hardwood.webp",
    gallery: [
      "/images/products/hardwood-2.webp",
      "/images/products/hardwood-3.webp",
      "/images/products/hardwood-4.webp",
      "/images/products/hardwood-5.webp",
      "/images/products/hardwood-6.webp",
      "/images/products/hardwood-7.webp",
    ],
    applications: [
      "products.hardwood.app1",
      "products.hardwood.app2",
    ],
    discussKey: "products.hardwood.discuss",
  },
  {
    slug: "softwood",
    nameKey: "products.softwood.name",
    descKey: "products.softwood.desc",
    image: "/images/products/softwood.webp",
    gallery: [
      "/images/products/softwood-2.webp",
      "/images/products/softwood-3.webp",
      "/images/products/softwood-4.webp",
    ],
    applications: [
      "products.softwood.app1",
      "products.softwood.app2",
    ],
    discussKey: "products.softwood.discuss",
  },
  {
    slug: "veneer",
    nameKey: "products.veneer.name",
    descKey: "products.veneer.desc",
    image: "/images/products/veneer.webp",
    gallery: [
      "/images/products/veneer-2.webp",
      "/images/products/veneer-3.webp",
      "/images/products/veneer-4.webp",
    ],
    applications: [
      "products.veneer.app1",
      "products.veneer.app2",
    ],
    discussKey: "products.veneer.discuss",
  },
  {
    slug: "birchVeneer",
    nameKey: "products.birchVeneer.name",
    image: "/images/products/birch-veneer.webp",
    gallery: [
      "/images/products/birch-veneer-2.webp",
      "/images/products/birch-veneer-3.webp",
      "/images/products/birch-veneer-4.webp",
    ],
    applications: [
      "products.birchVeneer.app1",
      "products.birchVeneer.app2",
    ],
    discussKey: "products.birchVeneer.discuss",
  },
  {
    slug: "mdf",
    nameKey: "products.mdf.name",
    image: "/images/products/mdf.webp",
    gallery: [
      "/images/products/mdf-2.webp",
      "/images/products/mdf-3.webp",
    ],
    applications: [
      "products.mdf.app1",
      "products.mdf.app2",
    ],
    discussKey: "products.mdf.discuss",
  },
  {
    slug: "blockboard",
    nameKey: "products.blockboard.name",
    image: "/images/products/blockboard.webp",
    gallery: [
      "/images/products/blockboard-2.webp",
      "/images/products/blockboard-3.webp",
    ],
    applications: [
      "products.blockboard.app1",
      "products.blockboard.app2",
    ],
    discussKey: "products.blockboard.discuss",
  },
  {
    slug: "osb",
    nameKey: "products.osb.name",
    image: "/images/products/osb.webp",
    gallery: [
      "/images/products/osb-2.webp",
      "/images/products/osb-3.webp",
    ],
    applications: [
      "products.osb.app1",
      "products.osb.app2",
    ],
    discussKey: "products.osb.discuss",
  },
  {
    slug: "birchLogs",
    nameKey: "products.birchLogs.name",
    image: "/images/products/birch-logs.webp",
    gallery: [
      "/images/products/birch-logs-2.webp",
      "/images/products/birch-logs-3.webp",
    ],
    applications: [
      "products.birchLogs.app1",
      "products.birchLogs.app2",
    ],
    discussKey: "products.birchLogs.discuss",
  },
];
