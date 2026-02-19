import type { Metadata } from "next";
import ProductCard from "@/components/marketplace/ProductCard";

export const metadata: Metadata = {
  title: "Browse Hemp Products | HempExchanges",
  description:
    "Shop lab-tested hemp flower, vapes, edibles and more from verified Miami-Dade dispensaries.",
};

const CATEGORY_PILLS = [
  "All",
  "Flower",
  "Vapes",
  "Edibles",
  "Topicals",
  "THC Blend",
  "THCP",
];

const STRAIN_TYPES = ["Indica", "Sativa", "Hybrid", "THC Blend", "THCP"];

const PRODUCTS = [
  {
    name: "OG Kush Hemp Flower 7g",
    price: 69.99,
    imageUrl: "/placeholder.jpg",
    strainType: "Indica" as const,
    thcPercentage: 0.28,
    storeSlug: "cannavibes",
    productSlug: "og-kush-7g",
  },
  {
    name: "Strawberry Cough Vape 0.5g",
    price: 32.99,
    compareAtPrice: 42.99,
    imageUrl: "/placeholder.jpg",
    strainType: "Sativa" as const,
    storeSlug: "cannavibes",
    productSlug: "strawberry-cough-vape",
  },
  {
    name: "CBN Sleep Gummies 30ct",
    price: 34.99,
    imageUrl: "/placeholder.jpg",
    strainType: "Indica" as const,
    storeSlug: "cannavibes",
    productSlug: "cbn-sleep-gummies",
  },
  {
    name: "THCP Reserve Blend Flower",
    price: 74.99,
    imageUrl: "/placeholder.jpg",
    strainType: "THCP" as const,
    thcPercentage: 0.1,
    storeSlug: "cannavibes",
    productSlug: "thcp-reserve",
  },
];

export default function BrowsePage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#1E1A14] py-16 px-8 text-center">
        <p className="eyebrow text-[#9E7E3A]">Miami-Dade Hemp Marketplace</p>
        <h1 className="font-display font-light text-[#F5F0E8] text-4xl tracking-wide mt-3">
          Browse Premium Hemp Products
        </h1>
        <span className="gold-line gold-line-center mt-6" />
      </section>

      {/* Filter Bar */}
      <div className="bg-[#FFFDF8] border-b border-[#E8E0D0] sticky top-[80px] z-40">
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex gap-3 flex-wrap items-center">
          <span className="eyebrow text-[#5C5448]">Filter By</span>

          {CATEGORY_PILLS.map((pill) => (
            <button
              key={pill}
              className={`font-sans text-xs tracking-widest uppercase px-4 py-2 border cursor-pointer rounded-sm transition-colors ${
                pill === "All"
                  ? "bg-[#9E7E3A] text-[#FFFDF8] border-[#9E7E3A]"
                  : "border-[#E8E0D0] text-[#5C5448] hover:border-[#9E7E3A] hover:text-[#9E7E3A]"
              }`}
            >
              {pill}
            </button>
          ))}

          <select className="ml-auto font-sans text-xs text-[#5C5448] border border-[#E8E0D0] px-3 py-2 bg-[#FFFDF8] cursor-pointer">
            <option>Sort: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-[1400px] mx-auto px-8 py-16">
        <div className="flex gap-12">

          {/* Sidebar */}
          <aside className="hidden md:block w-60 shrink-0">
            {/* Price Range */}
            <div>
              <p className="eyebrow text-[#9E7E3A] mb-4">Price Range</p>
              <div className="flex gap-2 mb-3">
                <input
                  type="number"
                  placeholder="Min"
                  className="border border-[#E8E0D0] px-3 py-2 text-sm bg-[#FFFDF8] w-full font-sans font-light text-[#5C5448]"
                />
                <input
                  type="number"
                  placeholder="Max"
                  className="border border-[#E8E0D0] px-3 py-2 text-sm bg-[#FFFDF8] w-full font-sans font-light text-[#5C5448]"
                />
              </div>
              {["Under $25", "25-50", "50-100", "100+"].map((range) => (
                <button
                  key={range}
                  className="block w-full text-left text-xs font-sans text-[#5C5448] py-1 hover:text-[#9E7E3A] transition-colors"
                >
                  {range}
                </button>
              ))}
            </div>

            <hr className="border-[#E8E0D0] my-6" />

            {/* Strain Type */}
            <div>
              <p className="eyebrow text-[#9E7E3A] mb-4">Strain Type</p>
              {STRAIN_TYPES.map((strain) => (
                <label
                  key={strain}
                  className="flex gap-2 items-center py-1 text-xs font-sans text-[#5C5448] cursor-pointer"
                >
                  <input type="checkbox" className="accent-[#9E7E3A]" />
                  {strain}
                </label>
              ))}
            </div>

            <hr className="border-[#E8E0D0] my-6" />

            {/* Store */}
            <div>
              <p className="eyebrow text-[#9E7E3A] mb-4">Store</p>
              <label className="flex gap-2 items-center py-1 text-xs font-sans text-[#5C5448] cursor-pointer">
                <input type="checkbox" className="accent-[#9E7E3A]" />
                CannaVibe
                <span className="ml-1 text-[#FFFDF8] text-[9px] bg-[#9E7E3A] px-1.5 py-0.5 font-sans uppercase tracking-widest">
                  PREMIUM
                </span>
              </label>
            </div>
          </aside>

          {/* Main Grid */}
          <div className="flex-1">
            <p className="font-sans font-light text-sm text-[#5C5448] mb-8">
              Showing {PRODUCTS.length} products
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-[#E8E0D0]">
              {PRODUCTS.map((product) => (
                <div key={product.productSlug} className="bg-white">
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
