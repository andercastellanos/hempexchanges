"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ProductForm, { type ProductFormValues } from "@/components/dashboard/ProductForm";
import { createClient } from "@/lib/supabase/client";

interface ProductPageProps {
  params: { id: string };
}

interface ProductRow {
  id: string;
  name: string;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  inventory_count: number;
  thc_percentage: number | null;
  cbd_percentage: number | null;
  strain_type: string | null;
  weight_grams: number | null;
  status: string;
  images: string[] | null;
  coa_url: string | null;
  categories: { name: string } | null;
}

export default function EditProductPage({ params }: ProductPageProps) {
  const router = useRouter();
  const [product, setProduct] = useState<ProductFormValues | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: storeData } = await supabase
        .from("stores")
        .select("id")
        .eq("owner_id", user.id)
        .single();

      const storeId = (storeData as { id?: string } | null)?.id;
      if (!storeId) return;

      const { data } = await supabase
        .from("products")
        .select("id, name, description, price, compare_at_price, inventory_count, thc_percentage, cbd_percentage, strain_type, weight_grams, status, images, coa_url, categories(name)")
        .eq("id", params.id)
        .eq("store_id", storeId)
        .single();

      if (!data) {
        setNotFound(true);
        return;
      }

      const row = data as unknown as ProductRow;
      setProduct({
        id: row.id,
        name: row.name,
        description: row.description ?? "",
        category: (row.categories?.name as ProductFormValues["category"]) ?? "Flower",
        price: row.price,
        compareAtPrice: row.compare_at_price ?? "",
        inventory: row.inventory_count,
        thc: row.thc_percentage ?? "",
        cbd: row.cbd_percentage ?? "",
        strainType: (row.strain_type as ProductFormValues["strainType"]) ?? "N/A",
        weight: row.weight_grams ?? "",
        status: (row.status as ProductFormValues["status"]) ?? "draft",
        images: row.images ?? [],
        coa_url: row.coa_url ?? "",
      });
    }
    void load();
  }, [params.id]);

  const handleSubmit = async (data: ProductFormValues) => {
    const supabase = createClient();

    const { data: catData } = await supabase
      .from("categories")
      .select("id")
      .eq("name", data.category)
      .single();

    const categoryId = (catData as { id?: string } | null)?.id ?? null;

    await supabase
      .from("products")
      .update({
        category_id: categoryId,
        name: data.name,
        description: data.description || null,
        price: Number(data.price) || 0,
        compare_at_price: data.compareAtPrice !== "" ? Number(data.compareAtPrice) : null,
        inventory_count: Number(data.inventory) || 0,
        thc_percentage: data.thc !== "" ? Number(data.thc) : null,
        cbd_percentage: data.cbd !== "" ? Number(data.cbd) : null,
        strain_type: data.strainType !== "N/A" ? data.strainType : null,
        weight_grams: data.weight !== "" ? Number(data.weight) : null,
        status: data.status,
        images: data.images.length > 0 ? data.images : null,
        coa_url: data.coa_url || null,
        is_available: data.status === "active",
      })
      .eq("id", params.id);

    router.push("/dashboard/products");
  };

  if (notFound) {
    return (
      <div className="space-y-4">
        <h2 className="font-display font-light text-3xl text-stone-800">Edit Product</h2>
        <p className="text-sm text-stone-500">Product not found.</p>
        <Link
          href="/dashboard/products"
          className="inline-block border border-[#9E7E3A] text-[#9E7E3A] py-3 px-6 text-xs tracking-widest uppercase hover:bg-[#9E7E3A]/5 transition-colors"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="space-y-6">
        <h2 className="font-display font-light text-3xl text-stone-800">Edit Product</h2>
        <p className="text-sm text-stone-400">Loading…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="font-display font-light text-3xl text-stone-800">Edit Product</h2>
      <ProductForm product={product} onSubmit={(data) => void handleSubmit(data)} />
    </div>
  );
}
