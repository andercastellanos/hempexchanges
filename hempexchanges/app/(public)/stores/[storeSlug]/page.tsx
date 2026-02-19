import type { Metadata } from "next";
import ProductCard from "@/components/marketplace/ProductCard";

interface StorePageProps {
  params: { storeSlug: string };
}

export async function generateMetadata({
  params,
}: StorePageProps): Promise<Metadata> {
  const name =
    params.storeSlug.charAt(0).toUpperCase() + params.storeSlug.slice(1);
  return {
    title: `${name} | HempExchanges`,
    description:
      "Shop premium hemp products from verified dispensaries on HempExchanges.",
  };
}

const STORE_DATA: Record<
  string,
  { name: string; initials: string; tagline: string }
> = {
  cannavibes: {
    name: "CannaVibe",
    initials: "CV",
    tagline: "Miami's Premier Hemp Destination",
  },
};

const PRODUCTS = [
  {
    name: "Blue Dream Hemp Flower 3.5g",
    price: 44.99,
    imageUrl: "/placeholder.jpg",
    strainType: "Sativa" as const,
    thcPercentage: 0.28,
    productSlug: "blue-dream-flower",
  },
  {
    name: "Mango Kush Vape Cart 1g",
    price: 38.99,
    compareAtPrice: 49.99,
    imageUrl: "/placeholder.jpg",
    strainType: "Hybrid" as const,
    thcPercentage: 0.22,
    productSlug: "mango-kush-vape",
  },
  {
    name: "Lavender Calm Gummies 25mg",
    price: 28.99,
    imageUrl: "/placeholder.jpg",
    strainType: "Indica" as const,
    productSlug: "lavender-gummies",
  },
  {
    name: "THCP Diamond Blend Flower",
    price: 59.99,
    imageUrl: "/placeholder.jpg",
    strainType: "THCP" as const,
    thcPercentage: 0.15,
    productSlug: "thcp-diamond-flower",
  },
];

export default function StorePage({ params }: StorePageProps) {
  const { storeSlug } = params;
  const store = STORE_DATA[storeSlug] ?? {
    name: storeSlug.charAt(0).toUpperCase() + storeSlug.slice(1),
    initials: storeSlug.slice(0, 2).toUpperCase(),
    tagline: "Premium Hemp Dispensary",
  };

  return (
    <>
      {/* ─── STORE BANNER ─── */}
      <div
        className="w-full h-56 relative overflow-hidden"
        style={{ backgroundColor: "#3C5A3E" }}
      >
        {/* Decorative bg monogram */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-display italic leading-none select-none"
            style={{
              fontSize: "16rem",
              color: "rgba(197,165,78,0.30)",
              fontFamily: "var(--font-playfair), Georgia, serif",
            }}
          >
            {store.initials}
          </span>
        </div>
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(60,90,62,0.60)" }}
        />
      </div>

      {/* ─── STORE INFO ─── */}
      <div className="max-w-[1200px] mx-auto px-8 py-8">
        <div
          className="flex items-center gap-6 border-b pb-8"
          style={{ borderColor: "#E8E0D0" }}
        >
          {/* Logo box */}
          <div
            className="w-20 h-20 flex items-center justify-center rounded-sm shrink-0"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E8E0D0",
            }}
          >
            <span
              className="font-display italic text-2xl"
              style={{
                color: "#9E7E3A",
                fontFamily: "var(--font-playfair), Georgia, serif",
              }}
            >
              {store.initials}
            </span>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1
              className="font-display font-light text-3xl tracking-wide"
              style={{
                color: "#1C1C1C",
                fontFamily: "var(--font-playfair), Georgia, serif",
              }}
            >
              {store.name}
            </h1>
            <p
              className="font-sans font-light text-sm tracking-widest uppercase mt-1"
              style={{ color: "#5C5448" }}
            >
              {store.tagline}
            </p>
          </div>

          {/* CTA */}
          <a href={`/stores/${storeSlug}`} className="btn-primary shrink-0">
            Shop Now
          </a>
        </div>
      </div>

      {/* ─── PRODUCTS ─── */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="section-title">Our Products</h2>
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px"
          style={{ backgroundColor: "#E8E0D0" }}
        >
          {PRODUCTS.map((product) => (
            <div key={product.productSlug} className="bg-white">
              <ProductCard {...product} storeSlug={storeSlug} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
