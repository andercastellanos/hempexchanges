"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Bike, Package, Store } from "lucide-react";
import { useCart, type GroupedByStore } from "@/hooks/useCart";

const INPUT_CLASSNAME =
  "border border-stone-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors rounded-none w-full";

const US_STATE_ABBREVIATIONS = [
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY",
] as const;

type StoreGroup = GroupedByStore[string];

const FULFILLMENT_OPTIONS = [
  { value: "pickup", icon: Store, label: "Pickup", desc: "Ready in 2–4 hours" },
  {
    value: "delivery",
    icon: Bike,
    label: "Local Delivery",
    desc: "Miami-Dade area only",
  },
  {
    value: "shipping",
    icon: Package,
    label: "Ship to Me",
    desc: "5–7 business days",
  },
] as const;

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const clearCart = useCart((state) => state.clearCart);

  const [resolvedStoreSlug, setResolvedStoreSlug] = useState<string | null>(null);
  const [storeGroup, setStoreGroup] = useState<StoreGroup | null>(null);

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [fulfillment, setFulfillment] = useState<
    "pickup" | "delivery" | "shipping"
  >("pickup");
  const [address, setAddress] = useState({
    fullName: "",
    line1: "",
    line2: "",
    city: "",
    state: "FL",
    zip: "",
  });
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const storeSlug = searchParams.get("store");
    const grouped = useCart.getState().groupedByStore();
    const currentStoreGroup = storeSlug ? grouped[storeSlug] : null;

    if (!storeSlug || !currentStoreGroup) {
      router.replace("/cart");
      return;
    }

    setResolvedStoreSlug(storeSlug);
    setStoreGroup(currentStoreGroup);
  }, [searchParams, router]);

  const handleSubmit = () => {
    if (!email || !storeGroup || !resolvedStoreSlug) return;

    const orderSummary = {
      orderId: `HE-${Math.floor(100000 + Math.random() * 900000)}`,
      storeName: storeGroup.storeName,
      storeSlug: resolvedStoreSlug,
      fulfillmentMethod: fulfillment,
      total: storeGroup.storeSubtotal,
      items: storeGroup.items,
    };

    sessionStorage.setItem("lastOrder", JSON.stringify(orderSummary));
    clearCart();
    router.push("/order-confirmation");
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-5 gap-16">
        <div className="md:col-span-3">
          <h1 className="font-['Playfair_Display'] font-light text-3xl text-stone-800 mb-10">
            Checkout
          </h1>

          <div className="mb-10">
            <h2 className="text-xs uppercase tracking-widest text-stone-500 mb-5 pb-2 border-b border-stone-200">
              Contact
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email address"
                required
                className={INPUT_CLASSNAME}
              />
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Phone (optional)"
                className={INPUT_CLASSNAME}
              />
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-xs uppercase tracking-widest text-stone-500 mb-5 pb-2 border-b border-stone-200">
              Fulfillment
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {FULFILLMENT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFulfillment(option.value)}
                  className={`p-4 border text-left transition-colors ${
                    fulfillment === option.value
                      ? "border-[#9E7E3A] bg-[#9E7E3A]/5"
                      : "border-stone-300 hover:border-stone-400"
                  }`}
                >
                  <option.icon size={18} className="text-stone-500 mb-2" />
                  <p className="text-sm font-medium text-stone-800">
                    {option.label}
                  </p>
                  <p className="text-xs text-stone-400 mt-0.5">{option.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {(fulfillment === "delivery" || fulfillment === "shipping") && (
            <div className="mb-10">
              <h2 className="text-xs uppercase tracking-widest text-stone-500 mb-5 pb-2 border-b border-stone-200">
                Shipping Address
              </h2>

              <div className="space-y-4">
                <input
                  value={address.fullName}
                  onChange={(event) =>
                    setAddress((current) => ({
                      ...current,
                      fullName: event.target.value,
                    }))
                  }
                  placeholder="Full Name"
                  className={INPUT_CLASSNAME}
                />
                <input
                  value={address.line1}
                  onChange={(event) =>
                    setAddress((current) => ({
                      ...current,
                      line1: event.target.value,
                    }))
                  }
                  placeholder="Address Line 1"
                  className={INPUT_CLASSNAME}
                />
                <input
                  value={address.line2}
                  onChange={(event) =>
                    setAddress((current) => ({
                      ...current,
                      line2: event.target.value,
                    }))
                  }
                  placeholder="Address Line 2 (optional)"
                  className={INPUT_CLASSNAME}
                />
                <div className="grid md:grid-cols-3 gap-4">
                  <input
                    value={address.city}
                    onChange={(event) =>
                      setAddress((current) => ({
                        ...current,
                        city: event.target.value,
                      }))
                    }
                    placeholder="City"
                    className={INPUT_CLASSNAME}
                  />
                  <select
                    value={address.state}
                    onChange={(event) =>
                      setAddress((current) => ({
                        ...current,
                        state: event.target.value,
                      }))
                    }
                    className={INPUT_CLASSNAME}
                  >
                    {US_STATE_ABBREVIATIONS.map((stateAbbreviation) => (
                      <option key={stateAbbreviation} value={stateAbbreviation}>
                        {stateAbbreviation}
                      </option>
                    ))}
                  </select>
                  <input
                    value={address.zip}
                    onChange={(event) =>
                      setAddress((current) => ({
                        ...current,
                        zip: event.target.value,
                      }))
                    }
                    placeholder="ZIP"
                    className={INPUT_CLASSNAME}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="mb-10">
            <h2 className="text-xs uppercase tracking-widest text-stone-500 mb-5 pb-2 border-b border-stone-200">
              Order Notes
            </h2>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Any special instructions for the store…"
              rows={3}
              className="border border-stone-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors rounded-none w-full resize-none"
            />
          </div>

          <div className="border border-stone-200 p-6">
            <h3 className="font-['Playfair_Display'] font-light text-lg text-stone-800 mb-1">
              Payment
            </h3>
            <p className="text-xs text-stone-400 mb-5">
              Secure payment processing
            </p>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-stone-500 uppercase tracking-wide block mb-1">
                  Card Number
                </label>
                <input
                  disabled
                  placeholder="•••• •••• •••• ••••"
                  className="border border-stone-200 bg-stone-50 px-4 py-3 text-sm w-full rounded-none text-stone-400 cursor-not-allowed"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-stone-500 uppercase tracking-wide block mb-1">
                    Expiry
                  </label>
                  <input
                    disabled
                    placeholder="MM / YY"
                    className="border border-stone-200 bg-stone-50 px-4 py-3 text-sm w-full rounded-none text-stone-400 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="text-xs text-stone-500 uppercase tracking-wide block mb-1">
                    CVC
                  </label>
                  <input
                    disabled
                    placeholder="•••"
                    className="border border-stone-200 bg-stone-50 px-4 py-3 text-sm w-full rounded-none text-stone-400 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>
            <p className="text-xs text-stone-400 italic mt-4">
              Payment integration coming soon — orders placed now will be
              confirmed manually by the store.
            </p>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-[#9E7E3A] text-white py-4 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors mt-8"
            type="button"
          >
            Place Order →
          </button>
        </div>

        <div className="md:col-span-2">
          <div className="sticky top-28 bg-[#F5F0E8] border border-stone-200 p-8">
            <h2 className="font-['Playfair_Display'] font-light text-xl text-stone-800 mb-2">
              Order Summary
            </h2>
            <p className="text-xs text-stone-400 uppercase tracking-wide mb-6">
              {storeGroup?.storeName} · {storeGroup?.items.length} item
              {storeGroup?.items.length !== 1 ? "s" : ""}
            </p>

            <div className="space-y-3 mb-6">
              {storeGroup?.items.map((item) => (
                <div key={item.productId} className="flex justify-between text-sm">
                  <span className="text-stone-600">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="text-stone-800">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-300 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Subtotal</span>
                <span>${storeGroup?.storeSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Shipping</span>
                <span className="text-stone-400 text-xs italic">
                  Calculated after checkout
                </span>
              </div>
            </div>

            <div className="border-t border-stone-300 mt-4 pt-4 flex justify-between font-medium">
              <span>Total</span>
              <span>${storeGroup?.storeSubtotal.toFixed(2)}</span>
            </div>

            {fulfillment && (
              <div className="mt-6 pt-4 border-t border-stone-200">
                <p className="text-xs text-stone-400 uppercase tracking-wide">
                  Fulfillment
                </p>
                <p className="text-sm text-stone-700 mt-1 capitalize">
                  {fulfillment === "delivery"
                    ? "Local Delivery"
                    : fulfillment === "shipping"
                      ? "Ship to Me"
                      : "In-Store Pickup"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
