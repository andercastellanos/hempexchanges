"use client";

import { useEffect, useState } from "react";
import ImageUploader from "@/components/dashboard/ImageUploader";
import { createClient } from "@/lib/supabase/client";

const LABEL_CLASSNAME =
  "text-xs uppercase tracking-widest text-stone-500 block mb-2";
const INPUT_CLASSNAME =
  "border border-stone-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors w-full";

type ToggleRowProps = {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
};

function ToggleRow({ label, description, enabled, onToggle }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-stone-200 last:border-b-0">
      <div>
        <p className="text-sm text-stone-800">{label}</p>
        <p className="text-xs text-stone-500 mt-1">{description}</p>
      </div>
      <button
        type="button"
        aria-pressed={enabled}
        onClick={onToggle}
        className={`relative h-6 w-12 border transition-colors ${
          enabled
            ? "border-[#9E7E3A] bg-[#9E7E3A]/10"
            : "border-stone-300 bg-transparent"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 border transition-all ${
            enabled
              ? "left-7 border-[#9E7E3A] bg-[#9E7E3A]"
              : "left-1 border-stone-400 bg-white"
          }`}
        />
      </button>
    </div>
  );
}

export default function StoreSettingsPage() {
  const [storeId, setStoreId] = useState<string | null>(null);
  const [storeName, setStoreName] = useState("");
  const [storeSlug, setStoreSlug] = useState("");
  const [description, setDescription] = useState("");

  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [instagram, setInstagram] = useState("");

  const [logoUrl, setLogoUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from("stores")
        .select("id, name, slug, description, logo_url, banner_url, address, city, state, zip, phone, email, website, instagram, fulfillment_pickup, fulfillment_delivery, fulfillment_shipping")
        .eq("owner_id", user.id)
        .single();

      if (!data) return;
      const row = data as Record<string, unknown>;
      setStoreId(row.id as string);
      setStoreName((row.name as string) ?? "");
      setStoreSlug((row.slug as string) ?? "");
      setDescription((row.description as string) ?? "");
      setAddress((row.address as string) ?? "");
      setCity((row.city as string) ?? "");
      setState((row.state as string) ?? "");
      setZip((row.zip as string) ?? "");
      setPhone((row.phone as string) ?? "");
      setEmail((row.email as string) ?? "");
      setWebsite((row.website as string) ?? "");
      setInstagram((row.instagram as string) ?? "");
      setLogoUrl((row.logo_url as string) ?? "");
      setBannerUrl((row.banner_url as string) ?? "");
      setPickupEnabled(Boolean(row.fulfillment_pickup));
      setDeliveryEnabled(Boolean(row.fulfillment_delivery));
      setShippingEnabled(Boolean(row.fulfillment_shipping));
    }
    void load();
  }, []);

  const [pickupEnabled, setPickupEnabled] = useState(true);
  const [deliveryEnabled, setDeliveryEnabled] = useState(true);
  const [shippingEnabled, setShippingEnabled] = useState(true);

  const handleSave = async () => {
    if (!storeId) return;
    const supabase = createClient();
    await supabase
      .from("stores")
      .update({
        name: storeName,
        slug: storeSlug,
        description: description || null,
        logo_url: logoUrl || null,
        banner_url: bannerUrl || null,
        address: address || null,
        city: city || null,
        state: state || null,
        zip: zip || null,
        phone: phone || null,
        email: email || null,
        website: website || null,
        instagram: instagram || null,
        fulfillment_pickup: pickupEnabled,
        fulfillment_delivery: deliveryEnabled,
        fulfillment_shipping: shippingEnabled,
      })
      .eq("id", storeId);
  };

  return (
    <div className="pb-24">
      <h2 className="font-display font-light text-3xl text-stone-800 mb-8">
        Store Settings
      </h2>

      <div className="space-y-6">
        <section className="border border-stone-200">
          <div className="bg-[#F5F0E8] border-b border-stone-200 px-6 py-4">
            <h3 className="font-display font-light text-xl text-stone-800">
              Store Identity
            </h3>
          </div>

          <div className="p-6 space-y-5">
            <div>
              <label className={LABEL_CLASSNAME}>Store Name</label>
              <input
                value={storeName}
                onChange={(event) => setStoreName(event.target.value)}
                className={INPUT_CLASSNAME}
              />
            </div>

            <div>
              <label className={LABEL_CLASSNAME}>Store Slug</label>
              <input
                value={storeSlug}
                onChange={(event) => setStoreSlug(event.target.value)}
                className={INPUT_CLASSNAME}
              />
              <p className="text-xs text-stone-500 mt-2">
                hempexchanges.com/stores/{storeSlug || "your-store"}
              </p>
            </div>

            <div>
              <label className={LABEL_CLASSNAME}>Description</label>
              <textarea
                rows={4}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className={`${INPUT_CLASSNAME} resize-none`}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-5">
              <div className="w-40 h-40">
                <ImageUploader
                  folder="store-logos"
                  multiple={false}
                  maxFiles={1}
                  aspectHint="Recommended: 400×400px square"
                  value={logoUrl ? [logoUrl] : []}
                  onChange={(urls) => setLogoUrl(urls[0] ?? "")}
                  label="Store Logo"
                />
              </div>

              <div>
                <ImageUploader
                  folder="store-banners"
                  multiple={false}
                  maxFiles={1}
                  aspectHint="Recommended: 1400×280px wide banner"
                  value={bannerUrl ? [bannerUrl] : []}
                  onChange={(urls) => setBannerUrl(urls[0] ?? "")}
                  label="Store Banner"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border border-stone-200">
          <div className="bg-[#F5F0E8] border-b border-stone-200 px-6 py-4">
            <h3 className="font-display font-light text-xl text-stone-800">
              Contact &amp; Location
            </h3>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className={LABEL_CLASSNAME}>Address</label>
              <input
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                className={INPUT_CLASSNAME}
              />
            </div>

            <div>
              <label className={LABEL_CLASSNAME}>City</label>
              <input
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className={INPUT_CLASSNAME}
              />
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className={LABEL_CLASSNAME}>State</label>
                <input
                  value={state}
                  onChange={(event) => setState(event.target.value)}
                  className={INPUT_CLASSNAME}
                />
              </div>
              <div>
                <label className={LABEL_CLASSNAME}>ZIP</label>
                <input
                  value={zip}
                  onChange={(event) => setZip(event.target.value)}
                  className={INPUT_CLASSNAME}
                />
              </div>
            </div>

            <div>
              <label className={LABEL_CLASSNAME}>Phone</label>
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className={INPUT_CLASSNAME}
              />
            </div>

            <div>
              <label className={LABEL_CLASSNAME}>Email</label>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={INPUT_CLASSNAME}
              />
            </div>

            <div>
              <label className={LABEL_CLASSNAME}>Website URL</label>
              <input
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
                className={INPUT_CLASSNAME}
              />
            </div>

            <div>
              <label className={LABEL_CLASSNAME}>Instagram URL</label>
              <input
                value={instagram}
                onChange={(event) => setInstagram(event.target.value)}
                className={INPUT_CLASSNAME}
              />
            </div>
          </div>
        </section>

        <section className="border border-stone-200">
          <div className="bg-[#F5F0E8] border-b border-stone-200 px-6 py-4">
            <h3 className="font-display font-light text-xl text-stone-800">
              Fulfillment Options
            </h3>
          </div>

          <div className="px-6">
            <ToggleRow
              label="In-Store Pickup"
              description="Allow customers to reserve and collect in store."
              enabled={pickupEnabled}
              onToggle={() => setPickupEnabled((current) => !current)}
            />
            <ToggleRow
              label="Local Delivery"
              description="Offer local delivery within your defined coverage."
              enabled={deliveryEnabled}
              onToggle={() => setDeliveryEnabled((current) => !current)}
            />
            <ToggleRow
              label="Shipping"
              description="Enable shipping fulfillment for eligible orders."
              enabled={shippingEnabled}
              onToggle={() => setShippingEnabled((current) => !current)}
            />
          </div>
        </section>

        <section className="border border-stone-200">
          <div className="bg-[#F5F0E8] border-b border-stone-200 px-6 py-4">
            <h3 className="font-display font-light text-xl text-stone-800">
              Danger Zone
            </h3>
          </div>

          <div className="p-6 bg-[#F5F0E8]">
            <button
              type="button"
              className="border border-red-500 text-red-600 py-3 px-6 text-xs tracking-widest uppercase hover:bg-red-50 transition-colors"
            >
              Deactivate Store
            </button>
            <p className="text-xs text-stone-500 mt-3">
              Deactivating your store will immediately hide products and disable
              checkout until reactivated.
            </p>
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 mt-8 border-t border-stone-200 bg-[#FFFDF8] py-4">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => void handleSave()}
            className="bg-[#9E7E3A] text-white py-4 px-8 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
