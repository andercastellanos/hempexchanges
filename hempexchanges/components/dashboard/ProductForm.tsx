"use client";

import { useEffect, useMemo, useState } from "react";
import { FileUp, ImagePlus } from "lucide-react";

export type ProductFormValues = {
  id?: string;
  name: string;
  description: string;
  category: "Flower" | "Edibles" | "Vapes" | "Tinctures" | "Topicals" | "Other";
  price: number | "";
  compareAtPrice: number | "";
  inventory: number | "";
  thc: number | "";
  cbd: number | "";
  strainType: "Indica" | "Sativa" | "Hybrid" | "N/A";
  weight: number | "";
  status: "active" | "draft";
  image?: string;
};

type ProductFormProps = {
  product?: Partial<ProductFormValues>;
  onSubmit?: (data: ProductFormValues) => void;
};

const LABEL_CLASSNAME =
  "text-xs uppercase tracking-widest text-stone-500 block mb-2";

const INPUT_CLASSNAME =
  "border border-stone-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors w-full";

const TEXTAREA_CLASSNAME =
  "border border-stone-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors w-full resize-none";

const defaultValues: ProductFormValues = {
  name: "",
  description: "",
  category: "Flower",
  price: "",
  compareAtPrice: "",
  inventory: "",
  thc: "",
  cbd: "",
  strainType: "N/A",
  weight: "",
  status: "draft",
  image: "/mock-product.jpg",
};

const toNumberOrEmpty = (value: string): number | "" => {
  if (value === "") return "";
  const parsed = Number(value);
  return Number.isNaN(parsed) ? "" : parsed;
};

export default function ProductForm({ product, onSubmit }: ProductFormProps) {
  const initialValues = useMemo<ProductFormValues>(
    () => ({
      ...defaultValues,
      ...product,
      status: product?.status ?? "draft",
    }),
    [product],
  );

  const [formData, setFormData] = useState<ProductFormValues>(initialValues);

  useEffect(() => {
    setFormData(initialValues);
  }, [initialValues]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className={LABEL_CLASSNAME}>Product Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(event) =>
              setFormData((current) => ({ ...current, name: event.target.value }))
            }
            className={INPUT_CLASSNAME}
          />
        </div>

        <div className="md:col-span-2">
          <label className={LABEL_CLASSNAME}>Description</label>
          <textarea
            value={formData.description}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                description: event.target.value,
              }))
            }
            rows={4}
            className={TEXTAREA_CLASSNAME}
          />
        </div>

        <div>
          <label className={LABEL_CLASSNAME}>Category</label>
          <select
            value={formData.category}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                category: event.target.value as ProductFormValues["category"],
              }))
            }
            className={INPUT_CLASSNAME}
          >
            <option value="Flower">Flower</option>
            <option value="Edibles">Edibles</option>
            <option value="Vapes">Vapes</option>
            <option value="Tinctures">Tinctures</option>
            <option value="Topicals">Topicals</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className={LABEL_CLASSNAME}>Price</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-stone-500">
              $
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={(event) =>
                setFormData((current) => ({
                  ...current,
                  price: toNumberOrEmpty(event.target.value),
                }))
              }
              className={`${INPUT_CLASSNAME} pl-7`}
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLASSNAME}>Compare At Price</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-stone-500">
              $
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={formData.compareAtPrice}
              onChange={(event) =>
                setFormData((current) => ({
                  ...current,
                  compareAtPrice: toNumberOrEmpty(event.target.value),
                }))
              }
              className={`${INPUT_CLASSNAME} pl-7`}
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLASSNAME}>Inventory Count</label>
          <input
            type="number"
            min="0"
            value={formData.inventory}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                inventory: toNumberOrEmpty(event.target.value),
              }))
            }
            className={INPUT_CLASSNAME}
          />
        </div>

        <div>
          <label className={LABEL_CLASSNAME}>THC %</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={formData.thc}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                thc: toNumberOrEmpty(event.target.value),
              }))
            }
            className={INPUT_CLASSNAME}
          />
        </div>

        <div>
          <label className={LABEL_CLASSNAME}>CBD %</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={formData.cbd}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                cbd: toNumberOrEmpty(event.target.value),
              }))
            }
            className={INPUT_CLASSNAME}
          />
        </div>

        <div>
          <label className={LABEL_CLASSNAME}>Strain Type</label>
          <select
            value={formData.strainType}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                strainType: event.target.value as ProductFormValues["strainType"],
              }))
            }
            className={INPUT_CLASSNAME}
          >
            <option value="Indica">Indica</option>
            <option value="Sativa">Sativa</option>
            <option value="Hybrid">Hybrid</option>
            <option value="N/A">N/A</option>
          </select>
        </div>

        <div>
          <label className={LABEL_CLASSNAME}>Weight (grams)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={formData.weight}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                weight: toNumberOrEmpty(event.target.value),
              }))
            }
            className={INPUT_CLASSNAME}
          />
        </div>

        <div>
          <label className={LABEL_CLASSNAME}>Status</label>
          <select
            value={formData.status}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                status: event.target.value as ProductFormValues["status"],
              }))
            }
            className={INPUT_CLASSNAME}
          >
            <option value="active">Active</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label className={LABEL_CLASSNAME}>Images</label>
          <button
            type="button"
            className="w-full border border-dashed border-[#9E7E3A] bg-[#F5F0E8] p-6 text-left hover:bg-[#9E7E3A]/5 transition-colors"
          >
            <div className="flex items-center gap-3 text-stone-700">
              <ImagePlus size={18} className="text-[#9E7E3A]" />
              <span className="text-sm">Upload Images</span>
            </div>
          </button>
        </div>

        <div>
          <label className={LABEL_CLASSNAME}>COA Upload</label>
          <button
            type="button"
            className="w-full border border-dashed border-[#9E7E3A] bg-[#F5F0E8] p-6 text-left hover:bg-[#9E7E3A]/5 transition-colors"
          >
            <div className="flex items-center gap-3 text-stone-700">
              <FileUp size={18} className="text-[#9E7E3A]" />
              <span className="text-sm">Upload Lab Report (PDF)</span>
            </div>
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-[#9E7E3A] text-white py-4 px-8 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors"
      >
        Save Product
      </button>
    </form>
  );
}
