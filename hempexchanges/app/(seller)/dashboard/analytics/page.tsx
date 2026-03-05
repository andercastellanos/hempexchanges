"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type DateRange = "7d" | "30d" | "90d" | "all";

const STATS = [
  { label: "Total Revenue", value: "$12,840" },
  { label: "Orders This Month", value: "47" },
  { label: "Average Order Value", value: "$68.94" },
  { label: "Store Views This Month", value: "1,204" },
];

const REVENUE_DATA = [
  { week: "Jan 6", revenue: 980 },
  { week: "Jan 13", revenue: 1420 },
  { week: "Jan 20", revenue: 1190 },
  { week: "Jan 27", revenue: 2140 },
  { week: "Feb 3", revenue: 1680 },
  { week: "Feb 10", revenue: 900 },
  { week: "Feb 17", revenue: 1870 },
  { week: "Feb 24", revenue: 2200 },
];

const TOP_PRODUCTS = [
  {
    rank: 1,
    name: "Blue Dream Flower",
    unitsSold: 34,
    revenue: "$4,080",
    pct: "31.8%",
  },
  {
    rank: 2,
    name: "Mango Kush Gummies",
    unitsSold: 28,
    revenue: "$3,360",
    pct: "26.2%",
  },
  {
    rank: 3,
    name: "Citrus Haze Vape",
    unitsSold: 19,
    revenue: "$2,280",
    pct: "17.8%",
  },
  {
    rank: 4,
    name: "CBG Focus Tincture",
    unitsSold: 14,
    revenue: "$1,680",
    pct: "13.1%",
  },
  {
    rank: 5,
    name: "Night Calm CBD Capsules",
    unitsSold: 9,
    revenue: "$1,080",
    pct: "8.4%",
  },
];

const REFERRAL_SOURCES = [
  { label: "Direct", pct: 42 },
  { label: "Browse Page", pct: 31 },
  { label: "Search", pct: 18 },
  { label: "Other", pct: 9 },
];

const FULFILLMENT_BREAKDOWN = [
  { label: "Pickup", pct: 55 },
  { label: "Delivery", pct: 30 },
  { label: "Shipping", pct: 15 },
];

const DATE_RANGE_OPTIONS: { label: string; value: DateRange }[] = [
  { label: "7 Days", value: "7d" },
  { label: "30 Days", value: "30d" },
  { label: "90 Days", value: "90d" },
  { label: "All Time", value: "all" },
];

function BarRow({ label, pct }: { label: string; pct: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-stone-600">{label}</span>
        <span className="text-xs text-stone-500">{pct}%</span>
      </div>
      <div className="h-1.5 bg-stone-200 w-full">
        <div
          className="h-full bg-[#9E7E3A]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  const [activeRange, setActiveRange] = useState<DateRange>("30d");

  return (
    <div className="space-y-10">
      <h1 className="font-display font-light text-3xl text-stone-800">
        Analytics
      </h1>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((stat) => (
          <article
            key={stat.label}
            className="border border-stone-200 bg-[#F5F0E8] p-6"
          >
            <p className="text-xs uppercase tracking-widest text-stone-500 mb-3">
              {stat.label}
            </p>
            <p className="font-display font-light text-3xl text-stone-800">
              {stat.value}
            </p>
          </article>
        ))}
      </div>

      {/* Date range selector */}
      <div className="flex items-center gap-2 flex-wrap">
        {DATE_RANGE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setActiveRange(opt.value)}
            className={`px-4 py-2 text-xs tracking-widest uppercase transition-colors ${
              activeRange === opt.value
                ? "bg-[#9E7E3A] text-white"
                : "border border-stone-300 text-stone-600 hover:border-[#9E7E3A] hover:text-[#9E7E3A]"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Revenue chart */}
      <section>
        <p className="text-xs uppercase tracking-widest text-stone-500 mb-6">
          Revenue Over Time
        </p>
        <div className="border border-stone-200 bg-[#FFFDF8] p-6">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart
              data={REVENUE_DATA}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
              <XAxis
                dataKey="week"
                tick={{ fontSize: 11, fill: "#78716c" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#78716c" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `$${v}`}
              />
              <Tooltip
                formatter={(value: number | undefined) => [
                  value !== undefined ? `$${value}` : "—",
                  "Revenue",
                ]}
                contentStyle={{
                  border: "1px solid #e7e5e4",
                  background: "#FFFDF8",
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#9E7E3A"
                strokeWidth={2}
                fill="#9E7E3A"
                fillOpacity={0.15}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Top products table */}
      <section>
        <p className="text-xs uppercase tracking-widest text-stone-500 mb-6">
          Top Products by Revenue
        </p>
        <div className="border border-stone-200 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead className="bg-[#F5F0E8] border-b border-stone-200">
              <tr>
                {["Rank", "Product Name", "Units Sold", "Revenue", "% of Total"].map(
                  (col) => (
                    <th
                      key={col}
                      className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4"
                    >
                      {col}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {TOP_PRODUCTS.map((product) => (
                <tr key={product.rank} className="border-b border-stone-200">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {product.rank === 1 && (
                        <span className="w-2 h-2 bg-[#9E7E3A] inline-block" />
                      )}
                      <span className="text-sm text-stone-500">
                        {product.rank}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-stone-800">
                    {product.name}
                  </td>
                  <td className="px-5 py-4 text-sm text-stone-600">
                    {product.unitsSold}
                  </td>
                  <td className="px-5 py-4 text-sm text-[#9E7E3A]">
                    {product.revenue}
                  </td>
                  <td className="px-5 py-4 text-sm text-stone-500">
                    {product.pct}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Traffic section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="border border-stone-200 bg-[#FFFDF8] p-6">
          <p className="text-xs uppercase tracking-widest text-stone-500 mb-6">
            Top Referral Sources
          </p>
          <div className="space-y-5">
            {REFERRAL_SOURCES.map((src) => (
              <BarRow key={src.label} label={src.label} pct={src.pct} />
            ))}
          </div>
        </div>

        <div className="border border-stone-200 bg-[#FFFDF8] p-6">
          <p className="text-xs uppercase tracking-widest text-stone-500 mb-6">
            Fulfillment Breakdown
          </p>
          <div className="space-y-5">
            {FULFILLMENT_BREAKDOWN.map((item) => (
              <BarRow key={item.label} label={item.label} pct={item.pct} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
