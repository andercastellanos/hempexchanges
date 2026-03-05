"use client";

import { useRouter } from "next/navigation";
import ProductForm, { type ProductFormValues } from "@/components/dashboard/ProductForm";
import { createClient } from "@/lib/supabase/client";

export default function NewProductPage() {
  const router = useRouter();

  const handleSubmit = async (data: ProductFormValues) => {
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

    const { data: catData } = await supabase
      .from("categories")
      .select("id")
      .eq("name", data.category)
      .single();

    const categoryId = (catData as { id?: string } | null)?.id ?? null;

    const slug = data.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    await supabase.from("products").insert({
      store_id: storeId,
      category_id: categoryId,
      name: data.name,
      slug,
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
    });

    router.push("/dashboard/products");
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display font-light text-3xl text-stone-800">Add Product</h2>
      <ProductForm onSubmit={(data) => void handleSubmit(data)} />
    </div>
  );
}
