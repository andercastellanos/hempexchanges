"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { CartItem } from "@/hooks/useCart";
import { useCart } from "@/hooks/useCart";
import { useCartDrawer } from "@/hooks/useCartDrawer";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export default function CartDrawer() {
  const isOpen = useCartDrawer((state) => state.isOpen);
  const close = useCartDrawer((state) => state.close);

  const items = useCart((state) => state.items);
  const hasMultipleStores = useCart((state) => state.hasMultipleStores);
  const subtotal = useCart((state) => state.subtotal());
  const removeItem = useCart((state) => state.removeItem);
  const updateQuantity = useCart((state) => state.updateQuantity);

  const checkoutHref = useMemo(() => {
    if (hasMultipleStores || items.length === 0) {
      return "/cart";
    }

    return `/checkout?store=${encodeURIComponent(items[0].storeSlug)}`;
  }, [hasMultipleStores, items]);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");

      return () => {
        document.body.classList.remove("overflow-hidden");
      };
    }

    document.body.classList.remove("overflow-hidden");
  }, [isOpen]);

  const handleDecreaseQuantity = (item: CartItem) => {
    if (item.quantity <= 1) {
      removeItem(item.productId, item.storeId);
      return;
    }

    updateQuantity(item.productId, item.storeId, item.quantity - 1);
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={close}
        aria-hidden={!isOpen}
      />

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-[#FFFDF8] transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Your Cart"
        aria-hidden={!isOpen}
      >
        <header className="flex items-center justify-between border-b border-stone-200 px-6 py-5">
          <h2 className="font-display text-xl font-light text-stone-900">
            Your Cart
          </h2>
          <button
            type="button"
            className="cursor-pointer text-2xl text-stone-400 transition-colors hover:text-stone-700"
            onClick={close}
            aria-label="Close cart"
          >
            ×
          </button>
        </header>

        {hasMultipleStores && (
          <div className="mx-0 border-l-4 border-amber-400 bg-amber-50 p-3">
            <p className="text-xs text-amber-800">
              Your cart has items from multiple stores. Each store requires a
              separate checkout.
            </p>
          </div>
        )}

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <ShoppingBag size={40} className="text-stone-300" />
            <p className="text-sm text-stone-500">Your cart is empty</p>
            <Link
              href="/browse"
              className="text-xs text-[#9E7E3A] underline"
              onClick={close}
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              {items.map((item) => (
                <div
                  key={`${item.storeId}-${item.productId}`}
                  className="flex gap-4 border-b border-stone-100 py-4"
                >
                  <div className="relative h-[52px] w-[52px] flex-shrink-0 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="52px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-medium text-stone-800">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-stone-400">
                      {item.storeName}
                    </p>

                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        className="flex h-6 w-6 items-center justify-center border border-stone-300 text-xs text-stone-600 transition-colors hover:border-stone-500"
                        onClick={() => handleDecreaseQuantity(item)}
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        −
                      </button>
                      <span className="w-4 text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="flex h-6 w-6 items-center justify-center border border-stone-300 text-xs text-stone-600 transition-colors hover:border-stone-500"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.storeId,
                            item.quantity + 1,
                          )
                        }
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <p className="text-sm font-medium text-[#9E7E3A]">
                    {formatCurrency(item.price)}
                  </p>
                </div>
              ))}
            </div>

            <footer className="space-y-4 border-t border-stone-200 p-6">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>

              <div className="flex flex-col gap-3">
                <Link
                  href="/cart"
                  className="block border border-[#9E7E3A] py-3 text-center text-xs uppercase tracking-widest text-[#9E7E3A] transition-colors hover:bg-[#9E7E3A]/5"
                  onClick={close}
                >
                  View Cart
                </Link>
                <Link
                  href={checkoutHref}
                  className="block bg-[#9E7E3A] py-3 text-center text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#8a6d31]"
                  onClick={close}
                >
                  Proceed to Checkout
                </Link>
              </div>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
