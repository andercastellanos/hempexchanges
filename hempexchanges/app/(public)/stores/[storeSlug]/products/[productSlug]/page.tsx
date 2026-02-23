"use client";

import Link from "next/link";
import { Award, FlaskConical, Heart, ShieldCheck } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useCartDrawer } from "@/hooks/useCartDrawer";

interface ProductPageProps {
  params: { storeSlug: string; productSlug: string };
}

function formatProductNameFromSlug(slug: string): string {
  const spaced = slug.replace(/-/g, " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export default function ProductPage({ params }: ProductPageProps) {
  const addItem = useCart((state) => state.addItem);
  const openCart = useCartDrawer((state) => state.open);

  const { storeSlug, productSlug } = params;
  const productName = formatProductNameFromSlug(productSlug);
  const productInitial = productSlug.charAt(0).toUpperCase();
  const store = {
    id: storeSlug,
    name: "CannaVibe",
  };
  const product = {
    id: `${storeSlug}-${productSlug}`,
    slug: productSlug,
    name: "Blue Dream Hemp Flower",
    price: 44.99,
    images: ["/placeholder.jpg"],
  };

  return (
    <>
      <div className="max-w-[1200px] mx-auto px-8 pt-8">
        <nav className="font-sans text-xs text-[#5C5448] tracking-wide flex gap-2 items-center">
          <Link href="/" className="hover:text-[#9E7E3A] transition-colors">
            Marketplace
          </Link>
          <span className="text-[#E8E0D0]">/</span>
          <Link
            href={`/stores/${storeSlug}`}
            className="hover:text-[#9E7E3A] transition-colors"
          >
            CannaVibe
          </Link>
          <span className="text-[#E8E0D0]">/</span>
          <span>{productName}</span>
        </nav>
      </div>

      <section className="max-w-[1200px] mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16 items-start">
          <div>
            <div className="aspect-square bg-[#F5F0E8] rounded-sm overflow-hidden flex items-center justify-center">
              <span className="font-display italic text-[#E8E0D0] text-[8rem] select-none">
                {productInitial}
              </span>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                type="button"
                className="w-20 h-20 bg-[#F5F0E8] border border-[#E8E0D0] cursor-pointer hover:border-[#9E7E3A] transition-colors"
                aria-label="View thumbnail 1"
              />
              <button
                type="button"
                className="w-20 h-20 bg-[#F5F0E8] border border-[#E8E0D0] cursor-pointer hover:border-[#9E7E3A] transition-colors"
                aria-label="View thumbnail 2"
              />
              <button
                type="button"
                className="w-20 h-20 bg-[#F5F0E8] border border-[#E8E0D0] cursor-pointer hover:border-[#9E7E3A] transition-colors"
                aria-label="View thumbnail 3"
              />
            </div>
          </div>

          <div>
            <Link
              href={`/stores/${storeSlug}`}
              className="eyebrow text-[#9E7E3A] text-xs hover:underline"
            >
              CannaVibe &mdash; Doral, FL
            </Link>

            <h1 className="font-display font-light text-[#1C1C1C] text-4xl tracking-wide mt-3 leading-snug">
              {product.name}
            </h1>

            <span className="gold-line mt-4 mb-6" />

            <div className="flex gap-3 items-center flex-wrap">
              <span className="text-white text-xs px-3 py-1 rounded-sm bg-[#9E7E3A] tracking-widest uppercase font-sans">
                Sativa
              </span>
              <span className="border border-[#E8E0D0] text-[#5C5448] text-xs px-3 py-1 font-sans">
                THC: 0.28%
              </span>
              <span className="border border-[#E8E0D0] text-[#5C5448] text-xs px-3 py-1 font-sans">
                CBD: 18%
              </span>
            </div>

            <div className="mt-6">
              <div className="flex items-baseline">
                <span className="font-display text-3xl text-[#9E7E3A] font-light">
                  ${product.price.toFixed(2)}
                </span>
                <span className="line-through text-[#5C5448] text-sm ml-3 font-sans">
                  $54.99
                </span>
              </div>
              <p className="font-sans text-xs text-[#5C5448] mt-1">$12.85 / gram</p>
            </div>

            <div className="mt-8">
              <p className="eyebrow text-[#5C5448] mb-3">Select Weight</p>
              <div className="flex gap-3 flex-wrap">
                <button
                  type="button"
                  className="border border-[#E8E0D0] text-[#5C5448] font-sans text-xs tracking-widest uppercase px-5 py-3 cursor-pointer"
                >
                  1g
                </button>
                <button
                  type="button"
                  className="border border-[#9E7E3A] text-[#9E7E3A] font-sans text-xs tracking-widest uppercase px-5 py-3 cursor-pointer"
                >
                  3.5g
                </button>
                <button
                  type="button"
                  className="border border-[#E8E0D0] text-[#5C5448] font-sans text-xs tracking-widest uppercase px-5 py-3 cursor-pointer"
                >
                  7g
                </button>
                <button
                  type="button"
                  className="border border-[#E8E0D0] text-[#5C5448] font-sans text-xs tracking-widest uppercase px-5 py-3 cursor-pointer"
                >
                  14g
                </button>
              </div>
            </div>

            <div className="mt-6 flex gap-4 items-center">
              <div className="flex items-center border border-[#E8E0D0]">
                <button
                  type="button"
                  className="px-4 py-3 text-[#5C5448] hover:text-[#9E7E3A] transition-colors font-sans"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="text-sm px-5 font-sans text-[#5C5448]">1</span>
                <button
                  type="button"
                  className="px-4 py-3 text-[#5C5448] hover:text-[#9E7E3A] transition-colors font-sans"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn-primary flex-1 text-center !py-4 !px-6 !text-sm !tracking-widest"
                onClick={() => {
                  addItem({
                    productId: product.id,
                    storeId: store.id,
                    storeSlug,
                    storeName: store.name,
                    name: product.name,
                    price: product.price,
                    image: product.images?.[0] ?? "",
                    quantity: 1,
                    slug: product.slug,
                  });
                  openCart();
                }}
              >
                Add to Cart
              </button>

              <button
                type="button"
                className="border border-[#E8E0D0] p-4 cursor-pointer text-[#5C5448] hover:text-[#9E7E3A] transition-colors"
                aria-label="Add to wishlist"
              >
                <Heart size={18} />
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-[#E8E0D0] flex gap-6 flex-wrap">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} color="#9E7E3A" />
                <span className="text-[10px] font-sans tracking-widest uppercase text-[#5C5448]">
                  Lab Tested
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FlaskConical size={14} color="#9E7E3A" />
                <span className="text-[10px] font-sans tracking-widest uppercase text-[#5C5448]">
                  Farm Grown USA
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={14} color="#9E7E3A" />
                <span className="text-[10px] font-sans tracking-widest uppercase text-[#5C5448]">
                  21+ Only
                </span>
              </div>
            </div>

            <div className="mt-6">
              <p className="eyebrow text-[#5C5448] text-[10px] mb-2">
                Certificate of Analysis
              </p>
              <a
                href="#"
                className="font-sans text-xs text-[#9E7E3A] underline cursor-pointer"
              >
                View Lab Report (PDF) &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-8 py-16 border-t border-[#E8E0D0]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="eyebrow text-[#9E7E3A] mb-4">Product Details</p>
            <span className="gold-line mb-8" />
            <h2 className="font-display font-light text-[#1C1C1C] text-2xl tracking-wide mb-6">
              About This Product
            </h2>
            <p className="font-sans font-light text-[#5C5448] text-sm leading-relaxed">
              Blue Dream Hemp Flower is hand-trimmed and slow-cured to preserve
              its terpene profile, delivering a smooth inhale with subtle berry
              and pine notes. This premium indoor-grown flower is selected for
              consistency, aroma, and balanced daytime effects. Every batch is
              processed under strict quality controls and sealed fresh to retain
              potency. Third-party lab testing confirms cannabinoid levels and
              verifies safety before release.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div>
                <p className="eyebrow text-[#9E7E3A] text-[10px]">Strain Type</p>
                <p className="font-sans font-light text-[#1C1C1C] text-sm mt-1">
                  Sativa
                </p>
              </div>
              <div>
                <p className="eyebrow text-[#9E7E3A] text-[10px]">Weight</p>
                <p className="font-sans font-light text-[#1C1C1C] text-sm mt-1">
                  3.5g
                </p>
              </div>
              <div>
                <p className="eyebrow text-[#9E7E3A] text-[10px]">THC Content</p>
                <p className="font-sans font-light text-[#1C1C1C] text-sm mt-1">
                  0.28%
                </p>
              </div>
              <div>
                <p className="eyebrow text-[#9E7E3A] text-[10px]">CBD Content</p>
                <p className="font-sans font-light text-[#1C1C1C] text-sm mt-1">
                  18%
                </p>
              </div>
              <div>
                <p className="eyebrow text-[#9E7E3A] text-[10px]">Origin</p>
                <p className="font-sans font-light text-[#1C1C1C] text-sm mt-1">
                  Oregon, USA
                </p>
              </div>
              <div>
                <p className="eyebrow text-[#9E7E3A] text-[10px]">Lab Tested</p>
                <p className="font-sans font-light text-[#1C1C1C] text-sm mt-1">
                  Yes
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow text-[#9E7E3A] mb-4">From The Store</p>
            <span className="gold-line mb-8" />

            <div className="border border-[#E8E0D0] p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 border border-[#E8E0D0] flex items-center justify-center">
                  <span className="font-display italic text-[#9E7E3A] text-lg">
                    CV
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-light text-[#1C1C1C] text-lg">
                    CannaVibe
                  </h3>
                  <p className="text-xs text-[#5C5448] font-sans">
                    Curated Hemp, Elevated Standards
                  </p>
                </div>
              </div>

              <p className="text-xs font-sans text-[#5C5448] leading-relaxed mt-2">
                Doral, FL · Premium Tier · Lab-Tested Products
              </p>

              <Link
                href={`/stores/${storeSlug}`}
                className="btn-ghost text-xs mt-4 inline-block"
              >
                View Full Store
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
