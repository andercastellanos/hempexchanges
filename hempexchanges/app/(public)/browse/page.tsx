"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Grid3X3, List, Search } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useCartDrawer } from "@/hooks/useCartDrawer";
import { createClient } from "@/lib/supabase/client";

type Category =
  | "Flower"
  | "Edibles"
  | "Vapes"
  | "Tinctures"
  | "Topicals";
type StrainType = "Indica" | "Sativa" | "Hybrid" | null;
type SortOption =
  | "Featured"
  | "Price: Low to High"
  | "Price: High to Low"
  | "Newest";
type ViewMode = "grid" | "list";
type ThcFilter = "under_0_3" | "0_3_and_below";
type FulfillmentOption = "Pickup" | "Delivery" | "Shipping";

type Product = {
  id: string;
  name: string;
  store: string;
  storeSlug: string;
  slug: string;
  category: Category;
  price: number;
  thc: string | null;
  strainType: StrainType;
  image: string;
};

const CATEGORY_PILLS = [
  "All",
  "Flower",
  "Edibles",
  "Vapes",
  "Tinctures",
  "Topicals",
] as const;

const SORT_OPTIONS: SortOption[] = [
  "Featured",
  "Price: Low to High",
  "Price: High to Low",
  "Newest",
];

const STRAIN_OPTIONS: Array<Exclude<StrainType, null>> = [
  "Indica",
  "Sativa",
  "Hybrid",
];
const THC_OPTIONS = [
  { id: "under_0_3" as const, label: "Under 0.3%" },
  { id: "0_3_and_below" as const, label: "0.3% and below" },
];
const FULFILLMENT_OPTIONS: FulfillmentOption[] = [
  "Pickup",
  "Delivery",
  "Shipping",
];

interface ProductRow {
  id: string;
  name: string;
  slug: string;
  price: number;
  thc_percentage: number | null;
  strain_type: string | null;
  images: string[] | null;
  categories: { name: string } | null;
  stores: {
    name: string;
    slug: string;
    fulfillment_pickup: boolean;
    fulfillment_delivery: boolean;
    fulfillment_shipping: boolean;
  } | null;
}

const ITEMS_PER_PAGE = 2;

function parseThcPercent(thc: string | null): number | null {
  if (!thc) return null;
  const value = Number(thc.replace("%", ""));
  return Number.isNaN(value) ? null : value;
}

function toggleStringInList(value: string, current: string[]): string[] {
  if (current.includes(value)) {
    return current.filter((item) => item !== value);
  }
  return [...current, value];
}

export default function BrowsePage() {
  const addItem = useCart((state) => state.addItem);
  const openCart = useCartDrawer((state) => state.open);

  const [products, setProducts] = useState<Product[]>([]);
  const [storeOptions, setStoreOptions] = useState<string[]>([]);
  const [storeFulfillment, setStoreFulfillment] = useState<
    Record<string, FulfillmentOption[]>
  >({});
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    (typeof CATEGORY_PILLS)[number]
  >("All");
  const [sortBy, setSortBy] = useState<SortOption>("Featured");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedStrains, setSelectedStrains] = useState<string[]>([]);
  const [selectedThcFilters, setSelectedThcFilters] = useState<ThcFilter[]>([]);
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [selectedFulfillment, setSelectedFulfillment] = useState<string[]>([]);

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function fetchProducts() {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("products")
        .select(
          "id, name, slug, price, thc_percentage, strain_type, images, categories(name), stores(name, slug, fulfillment_pickup, fulfillment_delivery, fulfillment_shipping)",
        )
        .eq("status", "active")
        .eq("is_available", true);

      if (error || !data) {
        setLoading(false);
        return;
      }

      const rows = data as unknown as ProductRow[];
      const mapped: Product[] = rows.map((row) => ({
        id: row.id,
        name: row.name,
        store: row.stores?.name ?? "",
        storeSlug: row.stores?.slug ?? "",
        slug: row.slug,
        category: (row.categories?.name ?? "Other") as Category,
        price: row.price,
        thc: row.thc_percentage != null ? `${row.thc_percentage}%` : null,
        strainType: (row.strain_type as StrainType) ?? null,
        image: row.images?.[0] ?? "/mock-product.jpg",
      }));

      const fulfillmentMap: Record<string, FulfillmentOption[]> = {};
      const storeNames = new Set<string>();
      for (const row of rows) {
        if (!row.stores) continue;
        const s = row.stores;
        storeNames.add(s.name);
        const opts: FulfillmentOption[] = [];
        if (s.fulfillment_pickup) opts.push("Pickup");
        if (s.fulfillment_delivery) opts.push("Delivery");
        if (s.fulfillment_shipping) opts.push("Shipping");
        fulfillmentMap[s.slug] = opts;
      }

      setProducts(mapped);
      setStoreOptions(Array.from(storeNames));
      setStoreFulfillment(fulfillmentMap);
      setLoading(false);
    }
    void fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);
    const search = searchQuery.trim().toLowerCase();

    const baseFiltered = products.filter((product) => {
      if (search) {
        const searchableText = [
          product.name,
          product.store,
          product.category,
          product.strainType ?? "",
        ]
          .join(" ")
          .toLowerCase();

        if (!searchableText.includes(search)) {
          return false;
        }
      }

      if (activeCategory !== "All" && product.category !== activeCategory) {
        return false;
      }

      if (min !== null && !Number.isNaN(min) && product.price < min) {
        return false;
      }
      if (max !== null && !Number.isNaN(max) && product.price > max) {
        return false;
      }

      if (selectedStrains.length > 0) {
        if (!product.strainType || !selectedStrains.includes(product.strainType)) {
          return false;
        }
      }

      if (selectedThcFilters.length > 0) {
        const thcValue = parseThcPercent(product.thc);
        if (thcValue === null) {
          return false;
        }

        const thcMatch = selectedThcFilters.some((option) => {
          if (option === "under_0_3") {
            return thcValue < 0.3;
          }

          return thcValue <= 0.3;
        });

        if (!thcMatch) {
          return false;
        }
      }

      if (selectedStores.length > 0 && !selectedStores.includes(product.store)) {
        return false;
      }

      if (selectedFulfillment.length > 0) {
        const storeOptions = storeFulfillment[product.storeSlug] ?? [];
        const fulfillmentMatch = selectedFulfillment.some((option) =>
          storeOptions.includes(option as FulfillmentOption),
        );

        if (!fulfillmentMatch) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...baseFiltered];

    if (sortBy === "Price: Low to High") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "Price: High to Low") {
      sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
  }, [
    activeCategory,
    maxPrice,
    minPrice,
    searchQuery,
    selectedFulfillment,
    selectedStores,
    selectedStrains,
    selectedThcFilters,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));

  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchQuery,
    activeCategory,
    minPrice,
    maxPrice,
    selectedStrains,
    selectedThcFilters,
    selectedStores,
    selectedFulfillment,
    sortBy,
    products,
    storeFulfillment,
  ]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage, filteredProducts]);

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  const clearAllFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setSortBy("Featured");
    setMinPrice("");
    setMaxPrice("");
    setSelectedStrains([]);
    setSelectedThcFilters([]);
    setSelectedStores([]);
    setSelectedFulfillment([]);
    setCurrentPage(1);
  };

  const handleAddToCart = (product: Product) => {
    addItem({
      productId: product.id,
      storeId: product.storeSlug,
      storeSlug: product.storeSlug,
      storeName: product.store,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      slug: product.slug,
    });
    openCart();
  };

  return (
    <div className="bg-[#FFFDF8] min-h-screen">
      <section className="w-full bg-[#F5F0E8] border-b border-stone-200">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-14">
          <h1 className="font-display font-light text-5xl text-stone-800">
            The Marketplace
          </h1>
          <p className="text-sm text-stone-600 mt-3 max-w-xl">
            Discover premium hemp products from verified local stores
          </p>

          <form
            className="mt-8"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <div className="flex border border-stone-300 bg-[#FFFDF8]">
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products, stores, strains..."
                className="flex-1 bg-transparent px-4 py-4 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#9E7E3A] text-white px-5 hover:bg-[#8a6d31] transition-colors"
                aria-label="Search marketplace"
              >
                <Search size={18} />
              </button>
            </div>
          </form>
        </div>
      </section>

      <div className="sticky top-[80px] z-30 bg-[#FFFDF8] border-b border-stone-200">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-4 flex flex-col xl:flex-row xl:items-center gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_PILLS.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${
                  activeCategory === category
                    ? "bg-[#9E7E3A] text-white border-[#9E7E3A]"
                    : "border-stone-300 text-stone-600 hover:border-[#9E7E3A]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 xl:ml-auto">
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="border border-stone-300 bg-transparent px-4 py-2 text-xs uppercase tracking-widest text-stone-600 focus:outline-none focus:border-[#9E7E3A] transition-colors"
            >
              <option value="Featured">Sort: Featured</option>
              <option value="Price: Low to High">Price: Low to High</option>
              <option value="Price: High to Low">Price: High to Low</option>
              <option value="Newest">Newest</option>
            </select>

            <div className="flex border border-stone-300">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`px-3 py-2 border-r border-stone-300 transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#9E7E3A] text-white"
                    : "text-stone-600 hover:text-stone-800"
                }`}
                aria-label="Grid view"
              >
                <Grid3X3 size={16} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`px-3 py-2 transition-colors ${
                  viewMode === "list"
                    ? "bg-[#9E7E3A] text-white"
                    : "text-stone-600 hover:text-stone-800"
                }`}
                aria-label="List view"
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="max-w-[1400px] mx-auto px-6 md:px-10 py-10">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-[260px] shrink-0 border border-stone-200 h-fit p-5">
            <div className="pb-6 border-b border-stone-200">
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-4">
                Price Range
              </p>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(event) => setMinPrice(event.target.value)}
                  className="border border-stone-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors w-full"
                />
                <span className="h-8 w-px bg-[#9E7E3A]" />
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(event.target.value)}
                  className="border border-stone-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors w-full"
                />
              </div>
            </div>

            <div className="py-6 border-b border-stone-200">
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-4">
                Strain Type
              </p>
              <div className="space-y-2">
                {STRAIN_OPTIONS.map((option) => (
                  <label key={option} className="flex items-center gap-2 text-sm text-stone-600">
                    <input
                      type="checkbox"
                      checked={selectedStrains.includes(option)}
                      onChange={() =>
                        setSelectedStrains((current) =>
                          toggleStringInList(option, current),
                        )
                      }
                      className="h-4 w-4 border border-stone-300 accent-[#9E7E3A]"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>

            <div className="py-6 border-b border-stone-200">
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-4">
                THC %
              </p>
              <div className="space-y-2">
                {THC_OPTIONS.map((option) => (
                  <label key={option.id} className="flex items-center gap-2 text-sm text-stone-600">
                    <input
                      type="checkbox"
                      checked={selectedThcFilters.includes(option.id)}
                      onChange={() =>
                        setSelectedThcFilters((current) =>
                          current.includes(option.id)
                            ? current.filter((value) => value !== option.id)
                            : [...current, option.id],
                        )
                      }
                      className="h-4 w-4 border border-stone-300 accent-[#9E7E3A]"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="py-6 border-b border-stone-200">
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-4">
                Store
              </p>
              <div className="space-y-2">
                {storeOptions.map((option) => (
                  <label key={option} className="flex items-center gap-2 text-sm text-stone-600">
                    <input
                      type="checkbox"
                      checked={selectedStores.includes(option)}
                      onChange={() =>
                        setSelectedStores((current) =>
                          toggleStringInList(option, current),
                        )
                      }
                      className="h-4 w-4 border border-stone-300 accent-[#9E7E3A]"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>

            <div className="py-6">
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-4">
                Fulfillment
              </p>
              <div className="space-y-2">
                {FULFILLMENT_OPTIONS.map((option) => (
                  <label key={option} className="flex items-center gap-2 text-sm text-stone-600">
                    <input
                      type="checkbox"
                      checked={selectedFulfillment.includes(option)}
                      onChange={() =>
                        setSelectedFulfillment((current) =>
                          toggleStringInList(option, current),
                        )
                      }
                      className="h-4 w-4 border border-stone-300 accent-[#9E7E3A]"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs uppercase tracking-widest text-[#9E7E3A] hover:text-[#8a6d31] transition-colors"
            >
              Clear All Filters
            </button>
          </aside>

          <div className="flex-1">
            {loading ? (
              <div className="border border-stone-200 bg-[#F5F0E8] p-8 text-center text-stone-500 text-sm animate-pulse">
                Loading products…
              </div>
            ) : null}
            <p className="text-sm text-stone-500 mb-6">
              {loading ? "" : `Showing ${filteredProducts.length} products`}
            </p>

            {paginatedProducts.length === 0 ? (
              <div className="border border-stone-200 bg-[#F5F0E8] p-8 text-center text-stone-500 text-sm">
                No products match your current filters.
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {paginatedProducts.map((product) => (
                  <article key={product.id} className="border border-stone-200 bg-white p-4 flex flex-col">
                    <Link
                      href={`/stores/${product.storeSlug}/products/${product.slug}`}
                      className="block"
                    >
                      <div className="relative aspect-square overflow-hidden bg-[#F5F0E8]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          className="object-cover"
                        />
                      </div>

                      <div className="mt-4 space-y-3">
                        <p className="text-[10px] uppercase tracking-widest text-[#9E7E3A]">
                          {product.store}
                        </p>
                        <h3 className="font-display font-light text-2xl text-stone-800 hover:text-[#9E7E3A] transition-colors">
                          {product.name}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          <span className="border border-stone-300 px-2 py-1 text-[10px] uppercase tracking-widest text-stone-600">
                            {product.category}
                          </span>
                          {product.thc && (
                            <span className="bg-stone-100 px-2 py-1 text-[10px] uppercase tracking-widest text-stone-600">
                              THC {product.thc}
                            </span>
                          )}
                        </div>
                        <p className="text-lg text-[#9E7E3A]">${product.price.toFixed(2)}</p>
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className="mt-4 w-full border border-[#9E7E3A] text-[#9E7E3A] py-3 text-xs tracking-widest uppercase hover:bg-[#9E7E3A] hover:text-white transition-colors"
                    >
                      Add to Cart
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {paginatedProducts.map((product) => (
                  <article key={product.id} className="border border-stone-200 bg-white p-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link
                        href={`/stores/${product.storeSlug}/products/${product.slug}`}
                        className="w-full sm:w-[120px] shrink-0"
                      >
                        <div className="relative aspect-square overflow-hidden bg-[#F5F0E8]">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="120px"
                            className="object-cover"
                          />
                        </div>
                      </Link>

                      <div className="flex-1 flex flex-col justify-between gap-4">
                        <Link
                          href={`/stores/${product.storeSlug}/products/${product.slug}`}
                          className="block"
                        >
                          <p className="text-[10px] uppercase tracking-widest text-[#9E7E3A]">
                            {product.store}
                          </p>
                          <h3 className="font-display font-light text-2xl text-stone-800 mt-1 hover:text-[#9E7E3A] transition-colors">
                            {product.name}
                          </h3>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <span className="border border-stone-300 px-2 py-1 text-[10px] uppercase tracking-widest text-stone-600">
                              {product.category}
                            </span>
                            {product.thc && (
                              <span className="bg-stone-100 px-2 py-1 text-[10px] uppercase tracking-widest text-stone-600">
                                THC {product.thc}
                              </span>
                            )}
                          </div>
                        </Link>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <p className="text-lg text-[#9E7E3A]">${product.price.toFixed(2)}</p>
                          <button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className="w-full sm:w-[180px] border border-[#9E7E3A] text-[#9E7E3A] py-3 text-xs tracking-widest uppercase hover:bg-[#9E7E3A] hover:text-white transition-colors"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 text-xs uppercase tracking-widest border border-stone-300 text-stone-600 disabled:opacity-40"
              >
                Previous
              </button>

              {pageNumbers.map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${
                    currentPage === page
                      ? "bg-[#9E7E3A] text-white border-[#9E7E3A]"
                      : "border-stone-300 text-stone-600 hover:border-[#9E7E3A]"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={currentPage === totalPages}
                className="px-4 py-2 text-xs uppercase tracking-widest border border-stone-300 text-stone-600 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
