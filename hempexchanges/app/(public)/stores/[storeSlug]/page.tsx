import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";

interface StorePageProps {
  params: { storeSlug: string };
}

interface StoreRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  banner_url: string | null;
  city: string | null;
  state: string | null;
}

interface ProductRow {
  id: string;
  name: string;
  slug: string;
  price: number;
  images: string[] | null;
  thc_percentage: number | null;
  strain_type: string | null;
  categories: { name: string } | null;
}

export async function generateMetadata({
  params,
}: StorePageProps): Promise<Metadata> {
  const supabase = createClient();
  const { data } = await supabase
    .from("stores")
    .select("name")
    .eq("slug", params.storeSlug)
    .eq("status", "active")
    .single();

  const name =
    (data as { name?: string } | null)?.name ??
    params.storeSlug.charAt(0).toUpperCase() + params.storeSlug.slice(1);

  return {
    title: `${name} | HempExchanges`,
    description:
      "Shop premium hemp products from verified dispensaries on HempExchanges.",
  };
}

export default async function StorePage({ params }: StorePageProps) {
  const { storeSlug } = params;
  const supabase = createClient();

  const { data: storeData } = await supabase
    .from("stores")
    .select("id, name, slug, description, logo_url, banner_url, city, state")
    .eq("slug", storeSlug)
    .eq("status", "active")
    .single();

  if (!storeData) {
    notFound();
  }

  const store = storeData as unknown as StoreRow;

  const { data: productsData } = await supabase
    .from("products")
    .select(
      "id, name, slug, price, images, thc_percentage, strain_type, categories(name)",
    )
    .eq("store_id", store.id)
    .eq("status", "active")
    .eq("is_available", true);

  const products = (productsData as unknown as ProductRow[]) ?? [];
  const initials = store.name.slice(0, 2).toUpperCase();

  return (
    <>
      {/* Banner */}
      <div className="w-full h-56 relative overflow-hidden bg-stone-800">
        {store.banner_url ? (
          <Image
            src={store.banner_url}
            alt={`${store.name} banner`}
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="font-display italic leading-none select-none"
              style={{
                fontSize: "16rem",
                color: "rgba(197,165,78,0.25)",
                fontFamily: "var(--font-playfair), Georgia, serif",
              }}
            >
              {initials}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-stone-900/50" />
      </div>

      {/* Store info */}
      <div className="max-w-[1200px] mx-auto px-8 py-8">
        <div className="flex items-center gap-6 border-b border-stone-200 pb-8">
          <div className="w-20 h-20 border border-stone-200 flex items-center justify-center shrink-0 bg-white overflow-hidden">
            {store.logo_url ? (
              <Image
                src={store.logo_url}
                alt={`${store.name} logo`}
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-display italic text-2xl text-[#9E7E3A]">
                {initials}
              </span>
            )}
          </div>

          <div className="flex-1">
            <h1 className="font-display font-light text-3xl text-stone-800">
              {store.name}
            </h1>
            {store.description && (
              <p className="text-sm text-stone-500 mt-1">{store.description}</p>
            )}
            {(store.city || store.state) && (
              <p className="text-xs text-stone-400 mt-1 uppercase tracking-widest">
                {[store.city, store.state].filter(Boolean).join(", ")}
              </p>
            )}
          </div>

          <Link
            href={`/stores/${storeSlug}`}
            className="bg-[#9E7E3A] text-white px-6 py-3 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors shrink-0"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Products */}
      <section className="max-w-[1400px] mx-auto px-8 py-12">
        <h2 className="font-display font-light text-2xl text-stone-800 mb-8">
          Our Products
        </h2>
        {products.length === 0 ? (
          <p className="text-sm text-stone-500">No products available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/stores/${storeSlug}/products/${product.slug}`}
                className="border border-stone-200 bg-white p-4 flex flex-col hover:border-[#9E7E3A] transition-colors"
              >
                <div className="aspect-square overflow-hidden bg-[#F5F0E8] relative">
                  {product.images?.[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-display italic text-stone-300 text-6xl">
                        {product.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-4 space-y-2">
                  {product.categories?.name && (
                    <p className="text-[10px] uppercase tracking-widest text-[#9E7E3A]">
                      {product.categories.name}
                    </p>
                  )}
                  <h3 className="font-display font-light text-xl text-stone-800">
                    {product.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.thc_percentage != null && (
                      <span className="bg-stone-100 px-2 py-1 text-[10px] uppercase tracking-widest text-stone-600">
                        THC {product.thc_percentage}%
                      </span>
                    )}
                    {product.strain_type && (
                      <span className="border border-stone-300 px-2 py-1 text-[10px] uppercase tracking-widest text-stone-600">
                        {product.strain_type}
                      </span>
                    )}
                  </div>
                  <p className="text-lg text-[#9E7E3A]">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
