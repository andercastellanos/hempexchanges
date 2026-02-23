"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { CartItem } from "@/hooks/useCart";
import type { FulfillmentMethod } from "@/types";

type LastOrder = {
  orderId: string;
  storeName: string;
  storeSlug: string;
  fulfillmentMethod: FulfillmentMethod;
  total: number;
  items: CartItem[];
};

function isLastOrder(value: unknown): value is LastOrder {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Partial<LastOrder>;

  return (
    typeof candidate.orderId === "string" &&
    typeof candidate.storeName === "string" &&
    typeof candidate.storeSlug === "string" &&
    (candidate.fulfillmentMethod === "pickup" ||
      candidate.fulfillmentMethod === "delivery" ||
      candidate.fulfillmentMethod === "shipping") &&
    typeof candidate.total === "number" &&
    Array.isArray(candidate.items)
  );
}

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<LastOrder | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const rawOrder = sessionStorage.getItem("lastOrder");

    if (rawOrder) {
      try {
        const parsed = JSON.parse(rawOrder);
        if (isLastOrder(parsed)) {
          setOrder(parsed);
        }
      } catch {
        setOrder(null);
      }
    }

    sessionStorage.removeItem("lastOrder");
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#FFFDF8] pt-32 pb-24 px-6 flex flex-col items-center">
        <div className="w-full max-w-xl" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF8] pt-32 pb-24 px-6 flex flex-col items-center">
      <style>{`
        @keyframes drawCircle {
          to { stroke-dashoffset: 0; }
        }
        @keyframes drawCheck {
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      <div className="w-full max-w-xl">
        {!order ? (
          <div className="text-center py-24">
            <p className="text-stone-400 text-sm mb-6">No order information found.</p>
            <Link
              href="/browse"
              className="text-xs uppercase tracking-widest text-[#9E7E3A] underline underline-offset-4"
            >
              Return to Browse
            </Link>
          </div>
        ) : (
          <>
            <div className="flex justify-center mb-10">
              <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
                <circle
                  cx="36"
                  cy="36"
                  r="34"
                  stroke="#9E7E3A"
                  strokeWidth="2"
                  fill="none"
                  style={{
                    strokeDasharray: 213,
                    strokeDashoffset: 213,
                    animation: "drawCircle 0.6s ease forwards",
                  }}
                />
                <polyline
                  points="22,37 31,46 50,28"
                  stroke="#9E7E3A"
                  strokeWidth="2"
                  strokeLinecap="square"
                  fill="none"
                  style={{
                    strokeDasharray: 40,
                    strokeDashoffset: 40,
                    animation: "drawCheck 0.4s ease 0.5s forwards",
                  }}
                />
              </svg>
            </div>

            <div className="text-center mb-10">
              <h1 className="font-['Playfair_Display'] font-light text-3xl text-stone-800 mb-3">
                Order Received
              </h1>
              <p className="text-sm text-stone-500 max-w-sm mx-auto leading-relaxed">
                Thank you for your order. {order.storeName} will reach out to
                confirm your{" "}
                {order.fulfillmentMethod === "pickup"
                  ? "pickup"
                  : order.fulfillmentMethod === "delivery"
                    ? "delivery"
                    : "shipment"}{" "}
                shortly.
              </p>
            </div>

            <div className="bg-[#F5F0E8] border border-stone-200 p-8 mb-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-stone-200">
                  <span className="text-xs uppercase tracking-widest text-stone-400">
                    Order
                  </span>
                  <span className="text-sm font-medium text-stone-800">
                    {order.orderId}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-stone-400">
                    Store
                  </span>
                  <span className="text-sm text-stone-700">{order.storeName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-stone-400">
                    Fulfillment
                  </span>
                  <span className="text-sm text-stone-700">
                    {order.fulfillmentMethod === "pickup"
                      ? "In-Store Pickup"
                      : order.fulfillmentMethod === "delivery"
                        ? "Local Delivery"
                        : "Shipping"}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-stone-200">
                  <span className="text-xs uppercase tracking-widest text-stone-400">
                    Total
                  </span>
                  <span className="text-sm font-medium text-stone-800">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-stone-400">
                    Status
                  </span>
                  <span className="text-xs bg-amber-100 text-amber-800 px-3 py-1 border border-amber-200">
                    Pending Confirmation
                  </span>
                </div>
              </div>
            </div>

            <div className="border-l-2 border-[#9E7E3A]/30 pl-6 mb-10">
              <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">
                What happens next
              </p>
              <p className="text-sm text-stone-600 leading-relaxed">
                {order.fulfillmentMethod === "pickup"
                  ? "You'll receive a confirmation email when your order is ready for pickup. Please bring a valid ID."
                  : order.fulfillmentMethod === "delivery"
                    ? "The store will contact you directly to arrange your delivery timing and confirm your address."
                    : "Your order will ship within 2–3 business days. Tracking information will be sent to your email."}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href="/browse"
                className="block text-center bg-[#9E7E3A] text-white py-4 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                href="/account/orders"
                className="block text-center text-xs text-stone-400 hover:text-stone-600 underline underline-offset-4 transition-colors py-2"
              >
                View Order History
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
