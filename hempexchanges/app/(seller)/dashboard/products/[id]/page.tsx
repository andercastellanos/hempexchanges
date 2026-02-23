import Link from "next/link";
import ProductForm, { type ProductFormValues } from "@/components/dashboard/ProductForm";

type EditProductPageProps = {
  params: { id: string };
};

const PRODUCTS: Array<{
  id: string;
  name: string;
  category: ProductFormValues["category"];
  price: number;
  inventory: number;
  status: ProductFormValues["status"];
  image: string;
}> = [
  {
    id: "1",
    name: "Blue Dream Flower",
    category: "Flower",
    price: 45.0,
    inventory: 120,
    status: "active",
    image: "/mock-product.jpg",
  },
  {
    id: "2",
    name: "Mango Kush Gummies",
    category: "Edibles",
    price: 28.0,
    inventory: 0,
    status: "active",
    image: "/mock-product.jpg",
  },
  {
    id: "3",
    name: "Citrus Haze Vape",
    category: "Vapes",
    price: 62.0,
    inventory: 34,
    status: "draft",
    image: "/mock-product.jpg",
  },
];

export default function EditProductPage({ params }: EditProductPageProps) {
  const product = PRODUCTS.find((item) => item.id === params.id);

  if (!product) {
    return (
      <div className="space-y-4">
        <h2 className="font-display font-light text-3xl text-stone-800">
          Edit Product
        </h2>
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

  return (
    <div className="space-y-6">
      <h2 className="font-display font-light text-3xl text-stone-800">
        Edit Product
      </h2>
      <ProductForm
        product={{
          id: product.id,
          name: product.name,
          description: "",
          category: product.category,
          price: product.price,
          compareAtPrice: "",
          inventory: product.inventory,
          thc: "",
          cbd: "",
          strainType: "N/A",
          weight: "",
          status: product.status,
          image: product.image,
        }}
      />
    </div>
  );
}
