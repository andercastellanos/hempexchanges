import type { Metadata } from "next";

type Props = {
  params: { storeSlug: string; productSlug: string };
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const productName = params.productSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title: `${productName} | HempExchanges`,
    description: "Shop premium lab-tested hemp products at HempExchanges.",
  };
}

export default function ProductLayout({ children }: Props) {
  return <>{children}</>;
}
