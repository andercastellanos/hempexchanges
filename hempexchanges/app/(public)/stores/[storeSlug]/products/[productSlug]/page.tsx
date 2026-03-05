"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Award, FlaskConical, Heart, ShieldCheck } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useCartDrawer } from "@/hooks/useCartDrawer";
import { createClient } from "@/lib/supabase/client";

interface ProductPageProps {
  params: { storeSlug: string; productSlug: string };
}

interface ProductData {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  images: string[] | null;
  coa_url: string | null;
  thc_percentage: number | null;
  cbd_percentage: number | null;
  strain_type: string | null;
  weight_grams: number | null;
  view_count: number;
  stores: { id: string; name: string; slug: string; city: string | null; state: string | null; description: string | null } | null;
  categories: { name: string } | null;
}

export default function ProductPage({ params }: ProductPageProps) {
  const addItem = useCart((state) => state.addItem);
  const openCart = useCartDrawer((state) => state.open);
  const { storeSlug, productSlug } = params;

  const [product, setProduct] = useState<ProductData | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    async function load() {
      const supabase = createClient();

      // Fetch store by slug first
      const { data: storeData } = await supabase
        .from("stores")
        .select("id")
        .eq("slug", storeSlug)
        .single();

      const storeId = (storeData as { id?: string } | null)?.id;
      if (!storeId) return;

      const { data } = await supabase
        .from("products")
        .select(
          "id, name, slug, description, price, compare_at_price, images, coa_url, thc_percentage, cbd_percentage, strain_type, weight_grams, view_count, stores(id, name, slug, city, state, description), categories(name)",
        )
        .eq("store_id", storeId)
        .eq("slug", productSlug)
        .single();

      if (!data) return;

      const p = data as unknown as ProductData;
      setProduct(p);

      // Increment view count
      await supabase
        .from("products")
        .update({ view_count: (p.view_count ?? 0) + 1 })
        .eq("id", p.id);
    }
    void load();
  }, [storeSlug, productSlug]);

  const storeName = product?.stores?.name ?? "CannaVibe";
  const storeCity = product?.stores?.city ?? "";
  const storeState = product?.stores?.state ?? "";
  const location = [storeCity, storeState].filter(Boolean).join(", ");
  const images = product?.images ?? [];
  const productName = product?.name ?? productSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <>
      <div className="max-w-[1200px] mx-auto px-8 pt-8">
        <nav className="font-sans text-xs text-[#5C5448] tracking-wide flex gap-2 items-center">
          <Link href="/browse" className="hover:text-[#9E7E3A] transition-colors">
            Marketplace
          </Link>
          <span className="text-[#E8E0D0]">/</span>
          <Link
            href={`/stores/${storeSlug}`}
            className="hover:text-[#9E7E3A] transition-colors"
          >
            {storeName}
          </Link>
          <span className="text-[#E8E0D0]">/</span>
          <span>{productName}</span>
        </nav>
      </div>

      <section className="max-w-[1200px] mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16 items-start">
          {/* Image gallery */}
          <div>
            <div className="aspect-square bg-[#F5F0E8] overflow-hidden relative">
              {images.length > 0 ? (
                <Image
                  src={images[selectedImage] ?? images[0] ?? ""}
                  alt={productName}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1200px) 55vw, 660px"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-display italic text-[#E8E0D0] text-[8rem] select-none">
                    {productName.charAt(0)}
                  </span>
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`w-20 h-20 border overflow-hidden relative transition-colors ${
                      selectedImage === idx
                        ? "border-[#9E7E3A]"
                        : "border-[#E8E0D0] hover:border-[#9E7E3A]"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div>
            <Link
              href={`/stores/${storeSlug}`}
              className="text-[#9E7E3A] text-xs uppercase tracking-widest hover:underline"
            >
              {storeName}{location ? ` — ${location}` : ""}
            </Link>

            <h1 className="font-display font-light text-[#1C1C1C] text-4xl tracking-wide mt-3 leading-snug">
              {productName}
            </h1>

            <hr className="border-t border-[#9E7E3A] w-12 mt-4 mb-6" />

            <div className="flex gap-3 items-center flex-wrap">
              {product?.strain_type && (
                <span className="bg-[#9E7E3A] text-white text-xs px-3 py-1 tracking-widest uppercase">
                  {product.strain_type}
                </span>
              )}
              {product?.thc_percentage != null && (
                <span className="border border-[#E8E0D0] text-[#5C5448] text-xs px-3 py-1">
                  THC: {product.thc_percentage}%
                </span>
              )}
              {product?.cbd_percentage != null && (
                <span className="border border-[#E8E0D0] text-[#5C5448] text-xs px-3 py-1">
                  CBD: {product.cbd_percentage}%
                </span>
              )}
            </div>

            <div className="mt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl text-[#9E7E3A] font-light">
                  ${(product?.price ?? 0).toFixed(2)}
                </span>
                {product?.compare_at_price != null && (
                  <span className="line-through text-[#5C5448] text-sm">
                    ${product.compare_at_price.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-8 flex gap-4 items-center">
              <button
                type="button"
                className="bg-[#9E7E3A] text-white flex-1 py-4 px-6 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors"
                onClick={() => {
                  if (!product) return;
                  addItem({
                    productId: product.id,
                    storeId: storeSlug,
                    storeSlug,
                    storeName,
                    name: productName,
                    price: product.price,
                    image: images[0] ?? "",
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
                className="border border-[#E8E0D0] p-4 text-[#5C5448] hover:text-[#9E7E3A] transition-colors"
                aria-label="Add to wishlist"
              >
                <Heart size={18} />
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-[#E8E0D0] flex gap-6 flex-wrap">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} color="#9E7E3A" />
                <span className="text-[10px] tracking-widest uppercase text-[#5C5448]">
                  Lab Tested
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FlaskConical size={14} color="#9E7E3A" />
                <span className="text-[10px] tracking-widest uppercase text-[#5C5448]">
                  Farm Grown USA
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={14} color="#9E7E3A" />
                <span className="text-[10px] tracking-widest uppercase text-[#5C5448]">
                  21+ Only
                </span>
              </div>
            </div>

            {product?.coa_url && (
              <div className="mt-6">
                <p className="text-[10px] uppercase tracking-widest text-[#5C5448] mb-2">
                  Certificate of Analysis
                </p>
                <a
                  href={product.coa_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#9E7E3A] underline"
                >
                  View Lab Report (PDF) →
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {product?.description && (
        <section className="max-w-[1200px] mx-auto px-8 py-12 border-t border-[#E8E0D0]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-[#9E7E3A] text-xs uppercase tracking-widest mb-4">
                Product Details
              </p>
              <hr className="border-t border-[#9E7E3A] w-12 mb-8" />
              <h2 className="font-display font-light text-[#1C1C1C] text-2xl tracking-wide mb-6">
                About This Product
              </h2>
              <p className="text-[#5C5448] text-sm leading-relaxed">
                {product.description}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {product.strain_type && (
                  <div>
                    <p className="text-[#9E7E3A] text-[10px] uppercase tracking-widest">Strain Type</p>
                    <p className="text-[#1C1C1C] text-sm mt-1">{product.strain_type}</p>
                  </div>
                )}
                {product.weight_grams != null && (
                  <div>
                    <p className="text-[#9E7E3A] text-[10px] uppercase tracking-widest">Weight</p>
                    <p className="text-[#1C1C1C] text-sm mt-1">{product.weight_grams}g</p>
                  </div>
                )}
                {product.thc_percentage != null && (
                  <div>
                    <p className="text-[#9E7E3A] text-[10px] uppercase tracking-widest">THC Content</p>
                    <p className="text-[#1C1C1C] text-sm mt-1">{product.thc_percentage}%</p>
                  </div>
                )}
                {product.cbd_percentage != null && (
                  <div>
                    <p className="text-[#9E7E3A] text-[10px] uppercase tracking-widest">CBD Content</p>
                    <p className="text-[#1C1C1C] text-sm mt-1">{product.cbd_percentage}%</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <p className="text-[#9E7E3A] text-xs uppercase tracking-widest mb-4">From The Store</p>
              <hr className="border-t border-[#9E7E3A] w-12 mb-8" />
              <div className="border border-[#E8E0D0] p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 border border-[#E8E0D0] flex items-center justify-center">
                    <span className="font-display italic text-[#9E7E3A] text-lg">
                      {storeName.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-light text-[#1C1C1C] text-lg">{storeName}</h3>
                    {product.stores?.description && (
                      <p className="text-xs text-[#5C5448]">{product.stores.description}</p>
                    )}
                  </div>
                </div>
                {location && (
                  <p className="text-xs text-[#5C5448]">{location}</p>
                )}
                <Link
                  href={`/stores/${storeSlug}`}
                  className="inline-block border border-[#9E7E3A] text-[#9E7E3A] px-4 py-2 text-xs tracking-widest uppercase hover:bg-[#9E7E3A]/5 transition-colors mt-4"
                >
                  View Full Store
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
