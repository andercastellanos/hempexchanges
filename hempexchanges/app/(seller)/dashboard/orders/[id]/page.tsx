"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type OrderStatus = "pending" | "confirmed" | "fulfilled" | "cancelled";
type FulfillmentType = "pickup" | "delivery" | "shipping";
type UpdatableStatus = "pending" | "confirmed" | "fulfilled";

type OrderDetail = {
  id: string;
  date: string;
  status: OrderStatus;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  fulfillment: FulfillmentType;
  items: Array<{ name: string; qty: number; unitPrice: number }>;
  platformFeeRate: number;
};

type OrderDetailPageProps = {
  params: { id: string };
};

const MOCK_ORDER: OrderDetail = {
  id: "ORD-1042",
  date: "2025-02-18",
  status: "confirmed",
  customer: {
    name: "Maria Garcia",
    email: "maria@example.com",
    phone: "305-555-0192",
    address: "1240 SW 8th St, Miami FL 33135",
  },
  fulfillment: "pickup",
  items: [
    { name: "Blue Dream Flower", qty: 2, unitPrice: 45.0 },
    { name: "Mango Kush Gummies", qty: 1, unitPrice: 28.0 },
  ],
  platformFeeRate: 0.05,
};

function getStatusClass(status: OrderStatus): string {
  if (status === "pending") {
    return "bg-amber-100 text-amber-800 border border-amber-200";
  }
  if (status === "confirmed") {
    return "bg-blue-100 text-blue-800 border border-blue-200";
  }
  if (status === "fulfilled") {
    return "bg-green-100 text-green-800 border border-green-200";
  }
  return "bg-red-100 text-red-800 border border-red-200";
}

function getFulfillmentLabel(fulfillment: FulfillmentType): string {
  if (fulfillment === "pickup") return "In-Store Pickup";
  if (fulfillment === "delivery") return "Local Delivery";
  return "Shipping";
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  const order: OrderDetail = useMemo(() => {
    if (params.id === MOCK_ORDER.id) return MOCK_ORDER;
    return { ...MOCK_ORDER, id: params.id };
  }, [params.id]);

  const initialStatus: UpdatableStatus =
    order.status === "cancelled" ? "pending" : order.status;

  const [currentStatus, setCurrentStatus] = useState<OrderStatus>(order.status);
  const [selectedStatus, setSelectedStatus] = useState<UpdatableStatus>(initialStatus);

  const subtotal = useMemo(
    () => order.items.reduce((acc, item) => acc + item.qty * item.unitPrice, 0),
    [order.items],
  );
  const platformFee = subtotal * order.platformFeeRate;
  const total = subtotal + platformFee;

  return (
    <div className="space-y-8">
      <div className="border border-stone-200 bg-[#F5F0E8] p-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">
              Order #
            </p>
            <h2 className="font-display font-light text-3xl text-stone-800">
              {order.id}
            </h2>
            <p className="text-sm text-stone-500 mt-2">Placed on {order.date}</p>
          </div>

          <div className="flex flex-col md:items-end gap-3">
            <span
              className={`inline-flex px-3 py-1 text-xs uppercase tracking-widest ${getStatusClass(
                currentStatus,
              )}`}
            >
              {currentStatus}
            </span>
            <div className="flex items-center gap-2">
              <select
                value={selectedStatus}
                onChange={(event) =>
                  setSelectedStatus(event.target.value as UpdatableStatus)
                }
                className="border border-stone-300 bg-transparent px-4 py-2 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="fulfilled">Fulfilled</option>
              </select>
              <button
                type="button"
                onClick={() => setCurrentStatus(selectedStatus)}
                className="bg-[#9E7E3A] text-white py-2 px-4 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors"
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-stone-200 bg-[#F5F0E8] p-6">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">
          Fulfillment
        </p>
        <p className="font-display font-light text-2xl text-stone-800">
          {getFulfillmentLabel(order.fulfillment)}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[58%_42%] gap-6">
        <div className="space-y-6">
          <section className="border border-stone-200 p-6">
            <h3 className="font-display font-light text-2xl text-stone-800 mb-5">
              Customer Information
            </h3>
            <div className="space-y-3">
              <p className="text-sm text-stone-700">
                <span className="text-xs uppercase tracking-widest text-stone-400 mr-2">
                  Name
                </span>
                {order.customer.name}
              </p>
              <p className="text-sm text-stone-700">
                <span className="text-xs uppercase tracking-widest text-stone-400 mr-2">
                  Email
                </span>
                {order.customer.email}
              </p>
              <p className="text-sm text-stone-700">
                <span className="text-xs uppercase tracking-widest text-stone-400 mr-2">
                  Phone
                </span>
                {order.customer.phone}
              </p>
              <p className="text-sm text-stone-700">
                <span className="text-xs uppercase tracking-widest text-stone-400 mr-2">
                  Shipping Address
                </span>
                {order.customer.address}
              </p>
            </div>
          </section>

          <section className="border border-stone-200 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead className="bg-[#F5F0E8] border-b border-stone-200">
                <tr>
                  <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                    Product
                  </th>
                  <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                    Qty
                  </th>
                  <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                    Unit Price
                  </th>
                  <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.name} className="border-b border-stone-200">
                    <td className="px-5 py-4 text-sm text-stone-800">{item.name}</td>
                    <td className="px-5 py-4 text-sm text-stone-600">{item.qty}</td>
                    <td className="px-5 py-4 text-sm text-stone-600">
                      ${item.unitPrice.toFixed(2)}
                    </td>
                    <td className="px-5 py-4 text-sm text-[#9E7E3A]">
                      ${(item.qty * item.unitPrice).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>

        <aside className="border border-stone-200 p-6 h-fit">
          <h3 className="font-display font-light text-2xl text-stone-800 mb-6">
            Order Summary
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-600">Subtotal</span>
              <span className="text-stone-800">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-600">Platform Fee (5%)</span>
              <span className="text-stone-800">${platformFee.toFixed(2)}</span>
            </div>
          </div>
          <div className="mt-5 pt-5 border-t border-stone-200 flex items-center justify-between">
            <span className="text-sm uppercase tracking-widest text-stone-500">
              Total
            </span>
            <span className="text-lg text-[#9E7E3A]">${total.toFixed(2)}</span>
          </div>

          <Link
            href="/dashboard/orders"
            className="mt-8 inline-block border border-[#9E7E3A] text-[#9E7E3A] py-3 px-6 text-xs tracking-widest uppercase hover:bg-[#9E7E3A]/5 transition-colors"
          >
            Back to Orders
          </Link>
        </aside>
      </div>
    </div>
  );
}
