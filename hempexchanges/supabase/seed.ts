import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

async function seed() {
  console.log("Seeding categories...");

  const { data: categories, error: catError } = await supabase
    .from("categories")
    .upsert(
      [
        { name: "Flower", slug: "flower" },
        { name: "Edibles", slug: "edibles" },
        { name: "Vapes", slug: "vapes" },
        { name: "Tinctures", slug: "tinctures" },
        { name: "Topicals", slug: "topicals" },
      ],
      { onConflict: "slug" },
    )
    .select("id, name, slug");

  if (catError) {
    console.error("Category seed error:", catError.message);
    process.exit(1);
  }

  const categoryMap: Record<string, string> = {};
  for (const cat of categories ?? []) {
    categoryMap[cat.name] = cat.id;
  }

  console.log("Seeding CannaVibe store...");

  const { data: stores, error: storeError } = await supabase
    .from("stores")
    .upsert(
      [
        {
          name: "CannaVibe",
          slug: "cannavibe",
          description: "Premium hemp products crafted for the modern lifestyle.",
          city: "Miami",
          state: "FL",
          status: "active",
          subscription_tier: "free",
          transaction_fee_rate: 0.05,
          fulfillment_pickup: true,
          fulfillment_delivery: true,
          fulfillment_shipping: false,
        },
      ],
      { onConflict: "slug" },
    )
    .select("id");

  if (storeError) {
    console.error("Store seed error:", storeError.message);
    process.exit(1);
  }

  const storeId = stores?.[0]?.id;
  if (!storeId) {
    console.error("No store id returned");
    process.exit(1);
  }

  console.log("Seeding products...");

  const products = [
    {
      store_id: storeId,
      category_id: categoryMap["Flower"],
      name: "Blue Dream Flower",
      slug: "blue-dream-flower",
      price: 45.0,
      thc_percentage: 0.2,
      strain_type: "Hybrid",
      inventory_count: 120,
      status: "active",
    },
    {
      store_id: storeId,
      category_id: categoryMap["Edibles"],
      name: "Mango Kush Gummies",
      slug: "mango-kush-gummies",
      price: 28.0,
      inventory_count: 85,
      status: "active",
    },
    {
      store_id: storeId,
      category_id: categoryMap["Vapes"],
      name: "Citrus Haze Vape",
      slug: "citrus-haze-vape",
      price: 62.0,
      thc_percentage: 0.3,
      strain_type: "Sativa",
      inventory_count: 34,
      status: "active",
    },
    {
      store_id: storeId,
      category_id: categoryMap["Tinctures"],
      name: "Lavender CBD Tincture",
      slug: "lavender-cbd-tincture",
      price: 54.0,
      cbd_percentage: 25,
      inventory_count: 60,
      status: "active",
    },
    {
      store_id: storeId,
      category_id: categoryMap["Flower"],
      name: "OG Kush Flower",
      slug: "og-kush-flower",
      price: 50.0,
      thc_percentage: 0.2,
      strain_type: "Indica",
      inventory_count: 90,
      status: "active",
    },
  ];

  const { error: productError } = await supabase
    .from("products")
    .upsert(products, { onConflict: "store_id,slug" });

  if (productError) {
    console.error("Product seed error:", productError.message);
    process.exit(1);
  }

  console.log("Seed complete.");
}

seed().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
