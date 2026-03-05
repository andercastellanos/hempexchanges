"use client";

import Link from "next/link";
import { Check } from "lucide-react";

type PricingPlan = {
  name: string;
  price: string;
  fee: string;
  features: string[];
  ctaLabel: string;
  ctaVariant: "current" | "filled" | "outlined";
  badge?: string;
};

const TRANSACTIONS = [
  {
    date: "Feb 22, 2026",
    orderId: "HE-839412",
    orderTotal: "$78.50",
    feeRate: "5%",
    feeCollected: "$3.93",
    net: "$74.57",
  },
  {
    date: "Feb 20, 2026",
    orderId: "HE-838947",
    orderTotal: "$52.25",
    feeRate: "5%",
    feeCollected: "$2.61",
    net: "$49.64",
  },
  {
    date: "Feb 18, 2026",
    orderId: "HE-838621",
    orderTotal: "$124.00",
    feeRate: "5%",
    feeCollected: "$6.20",
    net: "$117.80",
  },
  {
    date: "Feb 15, 2026",
    orderId: "HE-838294",
    orderTotal: "$180.00",
    feeRate: "5%",
    feeCollected: "$9.00",
    net: "$171.00",
  },
  {
    date: "Feb 12, 2026",
    orderId: "HE-837901",
    orderTotal: "$45.00",
    feeRate: "5%",
    feeCollected: "$2.25",
    net: "$42.75",
  },
];

const PLANS: PricingPlan[] = [
  {
    name: "Starter",
    price: "$0 / month",
    fee: "5% transaction fee",
    features: [
      "Store profile page",
      "Up to 25 products",
      "Order management dashboard",
      "COA uploads on all products",
    ],
    ctaLabel: "Current Plan",
    ctaVariant: "current",
  },
  {
    name: "Pro",
    price: "$49 / month",
    fee: "2% transaction fee",
    features: [
      "Unlimited products",
      "Custom subdomain",
      "Analytics dashboard",
      "Shipping fulfillment enabled",
      "Featured placement eligibility",
    ],
    ctaLabel: "Upgrade to Pro",
    ctaVariant: "filled",
    badge: "Most Popular",
  },
  {
    name: "Premium",
    price: "$149 / month",
    fee: "0% transaction fee",
    features: [
      "Zero transaction fees",
      "Homepage banner placement (1x/month)",
      "Dedicated account support",
      "Early access to new features",
      "Multi-location support (coming soon)",
    ],
    ctaLabel: "Upgrade to Premium",
    ctaVariant: "outlined",
  },
];

export default function BillingPage() {
  return (
    <div className="space-y-12">
      <h1 className="font-display font-light text-3xl text-stone-800">
        Billing &amp; Plan
      </h1>

      {/* Current plan card */}
      <section className="bg-[#F5F0E8] border border-stone-200 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="font-display font-light text-4xl text-stone-800">
            Starter
          </p>
          <span className="inline-block mt-2 border border-stone-400 text-stone-500 text-xs tracking-widest uppercase px-3 py-1">
            Free Plan
          </span>
          <p className="text-sm text-stone-600 mt-3">
            5% fee per completed order
          </p>
          <p className="text-xs text-stone-400 mt-1">
            No renewal — free plan
          </p>
        </div>
        <Link
          href="/dashboard/billing"
          className="shrink-0 bg-[#9E7E3A] text-white hover:bg-[#8a6d31] transition-colors px-8 py-3 text-xs tracking-widest uppercase"
        >
          Upgrade Plan
        </Link>
      </section>

      {/* Transaction history */}
      <section>
        <p className="text-xs uppercase tracking-widest text-stone-500 mb-6">
          Recent Transactions
        </p>
        <div className="border border-stone-200 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse">
            <thead className="bg-[#F5F0E8] border-b border-stone-200">
              <tr>
                {["Date", "Order #", "Order Total", "Fee Rate", "Fee Collected", "Net"].map(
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
              {TRANSACTIONS.map((tx) => (
                <tr key={tx.orderId} className="border-b border-stone-200">
                  <td className="px-5 py-4 text-sm text-stone-500">
                    {tx.date}
                  </td>
                  <td className="px-5 py-4 text-sm text-stone-800">
                    {tx.orderId}
                  </td>
                  <td className="px-5 py-4 text-sm text-stone-600">
                    {tx.orderTotal}
                  </td>
                  <td className="px-5 py-4 text-sm text-stone-500">
                    {tx.feeRate}
                  </td>
                  <td className="px-5 py-4 text-sm text-stone-600">
                    {tx.feeCollected}
                  </td>
                  <td className="px-5 py-4 text-sm text-[#9E7E3A]">
                    {tx.net}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-stone-300 bg-[#F5F0E8]">
                <td
                  colSpan={6}
                  className="px-5 py-4 text-xs text-right text-[#9E7E3A] tracking-wide"
                >
                  Total fees collected this month: $47.20
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      {/* Plan comparison */}
      <section>
        <p className="text-xs uppercase tracking-widest text-stone-500 mb-8">
          Available Plans
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`relative bg-[#FFFDF8] border flex flex-col ${
                plan.ctaVariant === "filled"
                  ? "border-[#9E7E3A] shadow-md"
                  : "border-stone-200"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#9E7E3A] text-white text-[10px] tracking-widest uppercase px-3 py-1">
                  {plan.badge}
                </div>
              )}

              <div className="h-0.5 bg-[#9E7E3A]" />

              <div className="p-7 flex flex-col h-full">
                <h3 className="font-display font-light text-3xl text-stone-800">
                  {plan.name}
                </h3>
                <p className="font-display font-light text-3xl text-stone-800 mt-3">
                  {plan.price}
                </p>
                <p className="text-xs text-stone-500 mt-2">{plan.fee}</p>

                <div className="mt-6 border-t border-stone-200 pt-6 space-y-3 flex-1">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check
                        size={15}
                        className="text-[#9E7E3A] mt-0.5 shrink-0"
                      />
                      <p className="text-sm text-stone-600">{feature}</p>
                    </div>
                  ))}
                </div>

                {plan.ctaVariant === "current" ? (
                  <button
                    disabled
                    className="mt-8 text-center py-4 px-6 text-xs tracking-widest uppercase border border-stone-300 text-stone-400 cursor-not-allowed opacity-60"
                  >
                    {plan.ctaLabel}
                  </button>
                ) : (
                  <Link
                    href="/register"
                    className={`mt-8 text-center py-4 px-6 text-xs tracking-widest uppercase transition-colors ${
                      plan.ctaVariant === "filled"
                        ? "bg-[#9E7E3A] text-white hover:bg-[#8a6d31]"
                        : "border border-[#9E7E3A] text-[#9E7E3A] hover:bg-[#9E7E3A] hover:text-white"
                    }`}
                  >
                    {plan.ctaLabel}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="text-xs text-stone-400 text-center mt-8">
          Plan upgrades take effect immediately. Downgrades apply at next
          billing cycle.
        </p>
      </section>

      {/* Danger zone */}
      <section className="border border-red-200 p-8">
        <p className="text-xs uppercase tracking-widest text-red-500 mb-5">
          Danger Zone
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <p className="text-sm text-stone-600 leading-relaxed">
              Cancelling will revert your store to the Starter plan at the end
              of your current billing period.
            </p>
          </div>
          <button className="shrink-0 border border-red-400 text-red-400 hover:bg-red-50 transition-colors px-6 py-3 text-xs tracking-widest uppercase">
            Cancel Plan
          </button>
        </div>
      </section>
    </div>
  );
}
