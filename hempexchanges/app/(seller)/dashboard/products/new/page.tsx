"use client";

import ProductForm, { type ProductFormValues } from "@/components/dashboard/ProductForm";

export default function NewProductPage() {
  const handleSubmit = (data: ProductFormValues) => {
    console.log("Create product payload:", data);
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display font-light text-3xl text-stone-800">Add Product</h2>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
}
