export type FulfillmentMethod = "pickup" | "delivery" | "shipping";

export type CheckoutFormData = {
  email: string;
  phone?: string;
  fulfillmentMethod: FulfillmentMethod;
  shippingAddress?: {
    fullName: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    zip: string;
  };
  orderNotes?: string;
};

export type Order = {
  id: string;
  storeId: string;
  storeSlug: string;
  storeName: string;
  items: import("@/hooks/useCart").CartItem[];
  subtotal: number;
  total: number;
  fulfillmentMethod: FulfillmentMethod;
  shippingAddress?: CheckoutFormData["shippingAddress"];
  status: "pending" | "confirmed" | "fulfilled" | "cancelled";
  createdAt: string;
};
