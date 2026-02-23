"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type OrderStatus = "pending" | "confirmed" | "fulfilled" | "cancelled";
type FulfillmentType = "pickup" | "delivery" | "shipping";

type SellerOrder = {
  id: string;
  date: string;
  customerName: string;
  itemCount: number;
  fulfillment: FulfillmentType;
  total: number;
  status: OrderStatus;
};

const MOCK_ORDERS: SellerOrder[] = [
  {
    id: "ORD-1042",
    date: "2025-02-18",
    customerName: "Maria Garcia",
    itemCount: 2,
    fulfillment: "pickup",
    total: 118.0,
    status: "confirmed",
  },
  {
    id: "ORD-1043",
    date: "2025-02-19",
    customerName: "Jordan Lee",
    itemCount: 3,
    fulfillment: "delivery",
    total: 163.5,
    status: "pending",
  },
  {
    id: "ORD-1044",
    date: "2025-02-19",
    customerName: "Ariana Soto",
    itemCount: 1,
    fulfillment: "shipping",
    total: 62.0,
    status: "fulfilled",
  },
  {
    id: "ORD-1045",
    date: "2025-02-20",
    customerName: "Carlos Nguyen",
    itemCount: 4,
    fulfillment: "pickup",
    total: 212.25,
    status: "cancelled",
  },
  {
    id: "ORD-1046",
    date: "2025-02-21",
    customerName: "Kiana Rivera",
    itemCount: 2,
    fulfillment: "delivery",
    total: 94.4,
    status: "confirmed",
  },
  {
    id: "ORD-1047",
    date: "2025-02-22",
    customerName: "Sebastian Cruz",
    itemCount: 5,
    fulfillment: "pickup",
    total: 286.75,
    status: "pending",
  },
];

const FILTER_TABS: Array<{ label: string; value: "all" | OrderStatus }> = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Fulfilled", value: "fulfilled" },
  { label: "Cancelled", value: "cancelled" },
];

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

export default function SellerOrdersPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | OrderStatus>("all");

  const filteredOrders = useMemo(() => {
    if (activeFilter === "all") {
      return MOCK_ORDERS;
    }
    return MOCK_ORDERS.filter((order) => order.status === activeFilter);
  }, [activeFilter]);

  return (
    <div className="space-y-8">
      <h2 className="font-display font-light text-3xl text-stone-800">Orders</h2>

      <div className="border border-stone-200 bg-[#F5F0E8] p-3">
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveFilter(tab.value)}
              className={`px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${
                activeFilter === tab.value
                  ? "border-[#9E7E3A] text-[#9E7E3A] bg-[#9E7E3A]/5"
                  : "border-stone-300 text-stone-500 hover:text-stone-700 hover:border-stone-500"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border border-stone-200 overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse">
          <thead className="bg-[#F5F0E8] border-b border-stone-200">
            <tr>
              <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                Order #
              </th>
              <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                Date
              </th>
              <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                Customer Name
              </th>
              <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                Items
              </th>
              <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                Fulfillment
              </th>
              <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                Total
              </th>
              <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                Status
              </th>
              <th className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id} className="border-b border-stone-200">
                <td className="px-5 py-4 text-sm text-stone-800">{order.id}</td>
                <td className="px-5 py-4 text-sm text-stone-600">{order.date}</td>
                <td className="px-5 py-4 text-sm text-stone-700">
                  {order.customerName}
                </td>
                <td className="px-5 py-4 text-sm text-stone-600">{order.itemCount}</td>
                <td className="px-5 py-4 text-sm text-stone-600 capitalize">
                  {order.fulfillment}
                </td>
                <td className="px-5 py-4 text-sm text-[#9E7E3A]">
                  ${order.total.toFixed(2)}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex px-3 py-1 text-xs uppercase tracking-widest ${getStatusClass(
                      order.status,
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <Link
                    href={`/dashboard/orders/${order.id}`}
                    className="inline-block border border-[#9E7E3A] text-[#9E7E3A] px-4 py-2 text-xs uppercase tracking-widest hover:bg-[#9E7E3A]/5 transition-colors"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
