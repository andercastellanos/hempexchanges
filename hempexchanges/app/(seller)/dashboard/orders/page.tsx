"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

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

interface OrderRow {
  id: string;
  created_at: string;
  status: string;
  total: number;
  fulfillment_type: string | null;
  profiles: { full_name: string | null } | null;
  order_items: { id: string }[];
}

const FILTER_TABS: Array<{ label: string; value: "all" | OrderStatus }> = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Fulfilled", value: "fulfilled" },
  { label: "Cancelled", value: "cancelled" },
];

function getStatusClass(status: OrderStatus): string {
  if (status === "pending") return "bg-amber-100 text-amber-800 border border-amber-200";
  if (status === "confirmed") return "bg-blue-100 text-blue-800 border border-blue-200";
  if (status === "fulfilled") return "bg-green-100 text-green-800 border border-green-200";
  return "bg-red-100 text-red-800 border border-red-200";
}

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState<SellerOrder[]>([]);
  const [activeFilter, setActiveFilter] = useState<"all" | OrderStatus>("all");

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: storeData } = await supabase
        .from("stores")
        .select("id")
        .eq("owner_id", user.id)
        .single();

      const storeId = (storeData as { id?: string } | null)?.id;
      if (!storeId) return;

      const { data } = await supabase
        .from("orders")
        .select("id, created_at, status, total, fulfillment_type, profiles(full_name), order_items(id)")
        .eq("store_id", storeId)
        .order("created_at", { ascending: false });

      const rows = (data as unknown as OrderRow[]) ?? [];
      setOrders(
        rows.map((row) => ({
          id: row.id.slice(0, 8).toUpperCase(),
          date: new Date(row.created_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          }),
          customerName: row.profiles?.full_name ?? "Unknown",
          itemCount: row.order_items.length,
          fulfillment: (row.fulfillment_type ?? "pickup") as FulfillmentType,
          total: row.total,
          status: (row.status as OrderStatus) ?? "pending",
        })),
      );
    }
    void load();
  }, []);

  const filteredOrders = useMemo(() => {
    if (activeFilter === "all") return orders;
    return orders.filter((order) => order.status === activeFilter);
  }, [activeFilter, orders]);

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
              {["Order #", "Date", "Customer Name", "Items", "Fulfillment", "Total", "Status", "Action"].map((col) => (
                <th key={col} className="px-5 py-4 text-left text-xs uppercase tracking-widest text-stone-500 font-medium">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-5 py-8 text-center text-sm text-stone-400">
                  No orders found.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order.id} className="border-b border-stone-200">
                  <td className="px-5 py-4 text-sm text-stone-800">{order.id}</td>
                  <td className="px-5 py-4 text-sm text-stone-600">{order.date}</td>
                  <td className="px-5 py-4 text-sm text-stone-700">{order.customerName}</td>
                  <td className="px-5 py-4 text-sm text-stone-600">{order.itemCount}</td>
                  <td className="px-5 py-4 text-sm text-stone-600 capitalize">{order.fulfillment}</td>
                  <td className="px-5 py-4 text-sm text-[#9E7E3A]">${order.total.toFixed(2)}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex px-3 py-1 text-xs uppercase tracking-widest ${getStatusClass(order.status)}`}>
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
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
