import Link from "next/link";
import Image from "next/image";

const STRAIN_BG: Record<string, string> = {
  Indica: "#3C5A3E",
  Sativa: "#9E7E3A",
  Hybrid: "#6B4F7A",
  "THC Blend": "#3D6B6B",
  THCP: "#5B4A8A",
};

interface ProductCardProps {
  name: string;
  price: number;
  compareAtPrice?: number;
  imageUrl: string;
  strainType?: "Indica" | "Sativa" | "Hybrid" | "THC Blend" | "THCP";
  thcPercentage?: number;
  storeSlug: string;
  productSlug: string;
}

export default function ProductCard({
  name,
  price,
  compareAtPrice,
  imageUrl,
  strainType,
  thcPercentage,
  storeSlug,
  productSlug,
}: ProductCardProps) {
  const displayStore =
    storeSlug.charAt(0).toUpperCase() + storeSlug.slice(1);

  return (
    <Link
      href={`/stores/${storeSlug}/products/${productSlug}`}
      className="market-card block"
    >
      {/* Image */}
      <div className="aspect-square relative overflow-hidden bg-[#F5F0E8]">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        {strainType && (
          <span
            className="absolute top-3 left-3 text-white text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-sm font-sans font-medium"
            style={{ backgroundColor: STRAIN_BG[strainType] }}
          >
            {strainType}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="px-4 py-4 bg-white border-t border-[#E8E0D0]">
        <p className="eyebrow text-[#9E7E3A] text-[10px] mb-1">{displayStore}</p>

        <h3 className="font-display font-light text-[#1C1C1C] text-base leading-snug">
          {name}
        </h3>

        <div className="flex items-baseline mt-2">
          <span className="text-[#9E7E3A] font-sans font-medium text-sm">
            ${price.toFixed(2)}
          </span>
          {compareAtPrice && (
            <span className="line-through text-[#5C5448] text-xs ml-2">
              ${compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>

        {thcPercentage !== undefined && (
          <p className="text-[10px] text-[#5C5448] mt-1">
            THC {thcPercentage}%
          </p>
        )}

        <div className="flex items-center gap-3 mt-3 pt-3 border-t border-[#E8E0D0]">
          <span className="text-[10px] text-[#5C5448] tracking-wider uppercase font-sans">
            Lab Tested
          </span>
          <span className="text-[#E8E0D0]">·</span>
          <span className="text-[10px] text-[#5C5448] tracking-wider uppercase font-sans">
            21+
          </span>
        </div>
      </div>
    </Link>
  );
}
