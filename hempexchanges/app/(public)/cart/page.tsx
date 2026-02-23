"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useCartDrawer } from "@/hooks/useCartDrawer";

export default function CartPage() {
  const items = useCart((state) => state.items);
  const groupedByStore = useCart((state) => state.groupedByStore);
  const subtotal = useCart((state) => state.subtotal);
  const updateQuantity = useCart((state) => state.updateQuantity);
  const removeItem = useCart((state) => state.removeItem);
  const closeDrawer = useCartDrawer((state) => state.close);
  const groupedItems = groupedByStore();
  const storeKeys = Object.keys(groupedItems);

  useEffect(() => {
    closeDrawer();
  }, [closeDrawer]);

  return (
    <div className="min-h-screen bg-[#FFFDF8] pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <h1 className="font-['Playfair_Display'] font-light text-3xl text-stone-800 mb-12">
        Shopping Cart
      </h1>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          {items.length === 0 ? (
            <div className="min-h-[420px] flex flex-col items-center justify-center gap-4 text-center">
              <ShoppingBag size={48} className="text-stone-300" />
              <p className="text-stone-500">Your cart is empty</p>
              <Link
                href="/browse"
                className="w-full max-w-xs border border-[#9E7E3A] text-[#9E7E3A] px-8 py-4 text-xs tracking-widest uppercase hover:bg-[#9E7E3A]/5 transition-colors text-center"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            Object.entries(groupedItems).map(([storeSlug, storeGroup]) => (
              <div key={storeSlug} className="mb-10">
                <p className="text-xs uppercase tracking-widest text-stone-400 border-b border-stone-200 pb-2 mb-6">
                  {storeGroup.storeName}
                </p>

                {storeGroup.items.map((item) => (
                  <div
                    key={`${item.storeId}-${item.productId}`}
                    className="flex gap-6 py-6 border-b border-stone-100"
                  >
                    <div className="w-20 h-20 bg-stone-100 flex-shrink-0 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <Link
                            href={`/stores/${item.storeSlug}/products/${item.slug}`}
                          >
                            <p className="text-sm font-medium text-stone-800 hover:text-[#9E7E3A] transition-colors">
                              {item.name}
                            </p>
                          </Link>
                        </div>
                        <p className="text-sm text-[#9E7E3A] font-medium ml-4">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() =>
                              item.quantity === 1
                                ? removeItem(item.productId, item.storeId)
                                : updateQuantity(
                                    item.productId,
                                    item.storeId,
                                    item.quantity - 1,
                                  )
                            }
                            className="w-7 h-7 border border-stone-300 text-stone-600 text-sm flex items-center justify-center hover:border-stone-500 transition-colors"
                            aria-label={`Decrease quantity for ${item.name}`}
                          >
                            −
                          </button>
                          <span className="text-sm w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.storeId,
                                item.quantity + 1,
                              )
                            }
                            className="w-7 h-7 border border-stone-300 text-stone-600 text-sm flex items-center justify-center hover:border-stone-500 transition-colors"
                            aria-label={`Increase quantity for ${item.name}`}
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.productId, item.storeId)}
                          className="text-xs text-stone-400 hover:text-stone-700 underline underline-offset-2 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))
          )}
        </div>

        <div className="md:col-span-1">
          <div className="sticky top-28 bg-[#F5F0E8] border border-stone-200 p-8">
            <h2 className="font-['Playfair_Display'] font-light text-xl text-stone-800 mb-6">
              Order Summary
            </h2>

            <div className="space-y-2 mb-6">
              {items.map((item) => (
                <div
                  key={`${item.storeId}-${item.productId}`}
                  className="flex justify-between text-sm"
                >
                  <span className="text-stone-600">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="text-stone-800">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-300 pt-4 mb-6 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Subtotal</span>
                <span className="text-stone-800">${subtotal().toFixed(2)}</span>
              </div>
              <p className="text-xs text-stone-400">Taxes calculated at checkout</p>
            </div>

            <div className="flex justify-between font-medium mb-8">
              <span className="text-stone-800">Total</span>
              <span className="text-stone-800">${subtotal().toFixed(2)}</span>
            </div>

            {storeKeys.length === 1 && (
              <Link
                href={`/checkout?store=${storeKeys[0]}`}
                className="block bg-[#9E7E3A] text-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors text-center"
              >
                Proceed to Checkout
              </Link>
            )}

            {storeKeys.length > 1 && (
              <>
                <div className="bg-amber-50 border border-amber-200 p-4 mb-4 text-xs text-amber-800">
                  Your cart has items from multiple stores. Each store requires a
                  separate checkout.
                </div>
                <div className="space-y-2">
                  {storeKeys.map((storeKey) => (
                    <Link
                      key={storeKey}
                      href={`/checkout?store=${storeKey}`}
                      className="block border border-[#9E7E3A] text-[#9E7E3A] px-8 py-4 text-xs tracking-widest uppercase hover:bg-[#9E7E3A]/5 transition-colors text-center"
                    >
                      Checkout · {groupedItems[storeKey].storeName}
                    </Link>
                  ))}
                </div>
              </>
            )}

            <p className="text-xs text-stone-400 text-center mt-4">
              Secure checkout · Hemp-compliant orders only
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
