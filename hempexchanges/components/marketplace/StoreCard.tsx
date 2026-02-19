import Link from "next/link";

interface StoreCardProps {
  name: string;
  slug: string;
  description: string;
  city: string;
  logoPlaceholder: string;
  subscriptionTier: "free" | "pro" | "premium";
  productCount: number;
  isFeatured?: boolean;
}

const TIER_STYLES: Record<
  StoreCardProps["subscriptionTier"],
  string
> = {
  free: "text-[#5C5448] text-[9px] border border-[#E8E0D0] px-2 py-0.5",
  pro: "text-[#9E7E3A] text-[9px] border border-[#9E7E3A] px-2 py-0.5",
  premium: "text-[#FFFDF8] text-[9px] bg-[#9E7E3A] px-2 py-0.5",
};

export default function StoreCard({
  name,
  slug,
  description,
  city,
  logoPlaceholder,
  subscriptionTier,
  productCount,
  isFeatured,
}: StoreCardProps) {
  return (
    <Link href={`/stores/${slug}`} className="market-card block no-underline">
      {/* Top — banner with initials */}
      <div className="relative h-36 bg-[#F5F0E8] overflow-hidden flex items-center justify-center">
        <span className="font-display italic text-[#E8E0D0] text-8xl leading-none select-none">
          {logoPlaceholder}
        </span>
        {isFeatured && (
          <span className="absolute top-3 right-3 eyebrow bg-[#9E7E3A] text-[#FFFDF8] text-[9px] px-2 py-1 tracking-widest">
            FEATURED
          </span>
        )}
      </div>

      {/* Bottom — store info */}
      <div className="p-5 bg-white">
        <h3 className="font-display font-light text-[#1C1C1C] text-lg tracking-wide">
          {name}
        </h3>
        <p className="eyebrow text-[10px] text-[#9E7E3A] mt-1">{city}</p>
        <p className="font-sans font-light text-[#5C5448] text-xs leading-relaxed mt-3 line-clamp-2">
          {description}
        </p>

        {/* Footer row */}
        <div className="mt-4 pt-4 border-t border-[#E8E0D0] flex justify-between items-center">
          <span className="text-xs text-[#5C5448] font-sans">
            {productCount} Products
          </span>
          <span className={`font-sans uppercase tracking-widest ${TIER_STYLES[subscriptionTier]}`}>
            {subscriptionTier}
          </span>
        </div>
      </div>
    </Link>
  );
}
