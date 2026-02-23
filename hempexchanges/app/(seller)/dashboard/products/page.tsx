"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Archive } from "lucide-react";

type ProductStatus = "active" | "draft" | "archived";

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  inventory: number;
  status: ProductStatus;
  image: string;
};

const PRODUCTS: Product[] = [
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

export default function SellerProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ProductStatus>("all");

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" ? true : product.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const getStatusDotClass = (status: ProductStatus) => {
    if (status === "active") return "text-green-600";
    if (status === "draft") return "text-stone-400";
    return "text-red-600";
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display font-light text-3xl text-stone-800">Products</h2>
        <Link
          href="/dashboard/products/new"
          className="border border-[#9E7E3A] text-[#9E7E3A] py-3 px-6 text-xs tracking-widest uppercase transition-colors hover:bg-[#9E7E3A] hover:text-white"
        >
          Add Product
        </Link>
      </div>

      <div className="bg-[#F5F0E8] border border-stone-200 p-4 flex flex-col md:flex-row gap-3 md:items-center">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by product name"
          className="border border-stone-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors w-full"
        />
        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value as "all" | ProductStatus)
          }
          className="border border-stone-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors w-full md:w-[220px]"
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <div className="border border-stone-200 overflow-x-auto">
        <table className="w-full min-w-[840px] border-collapse">
          <thead className="bg-[#F5F0E8] border-b border-stone-200">
            <tr>
              <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                Image
              </th>
              <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                Name
              </th>
              <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                Category
              </th>
              <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                Price
              </th>
              <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                Inventory
              </th>
              <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                Status
              </th>
              <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className="border-b border-stone-200">
                <td className="px-5 py-4">
                  <div className="w-10 h-10 border border-stone-200 overflow-hidden bg-[#F5F0E8]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </td>
                <td className="px-5 py-4 text-sm text-stone-800">{product.name}</td>
                <td className="px-5 py-4 text-sm text-stone-600">{product.category}</td>
                <td className="px-5 py-4 text-sm text-[#9E7E3A]">
                  ${product.price.toFixed(2)}
                </td>
                <td className="px-5 py-4 text-sm text-stone-600">{product.inventory}</td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-stone-600">
                    <span className={`leading-none ${getStatusDotClass(product.status)}`}>
                      ●
                    </span>
                    {product.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/dashboard/products/${product.id}`}
                      className="text-xs text-[#9E7E3A] uppercase tracking-widest hover:text-[#8a6d31] transition-colors"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      className="text-stone-500 hover:text-stone-700 transition-colors"
                      aria-label={`Archive ${product.name}`}
                    >
                      <Archive size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
