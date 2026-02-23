"use client";

import Link from "next/link";
import { Check } from "lucide-react";

type Step = {
  number: string;
  title: string;
  body: string;
};

type Feature = {
  text: string;
};

type PricingPlan = {
  name: string;
  price: string;
  fee: string;
  features: string[];
  ctaLabel: string;
  ctaStyle: "outlined" | "filled";
  highlighted?: boolean;
  badge?: string;
};

const PROCESS_STEPS: Step[] = [
  {
    number: "01",
    title: "Apply",
    body: "Fill out your store application. Tell us about your products, your standards, and what makes your store worth discovering.",
  },
  {
    number: "02",
    title: "Get Approved",
    body: "Our team reviews every application within 48 hours. We approve stores that meet our quality and compliance standards -- no exceptions.",
  },
  {
    number: "03",
    title: "Build Your Store",
    body: "Upload your logo, banner, and products directly from your dashboard. No developers needed. No files to send.",
  },
  {
    number: "04",
    title: "Start Selling",
    body: "Your store goes live on the marketplace. Buyers find you through search, browse, and featured placements. You handle fulfillment your way.",
  },
];

const PLATFORM_FEATURES: Feature[] = [
  {
    text: "Your own storefront URL -- hempexchanges.com/stores/your-store",
  },
  {
    text: "Drag-and-drop product image uploads via Cloudinary CDN",
  },
  {
    text: "Lab report (COA) upload on every product",
  },
  {
    text: "Order management dashboard with fulfillment tracking",
  },
  {
    text: "Pickup, delivery, and shipping fulfillment options",
  },
  {
    text: "Analytics -- revenue, product views, order trends",
  },
  {
    text: "Featured placement opportunities for homepage and category visibility",
  },
  {
    text: "Custom subdomain on Pro and Premium plans",
  },
];

const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    price: "$0 / month",
    fee: "5% transaction fee per order",
    features: [
      "Store profile page",
      "Up to 25 products",
      "Order management dashboard",
      "COA upload on all products",
      "Pickup & delivery fulfillment",
    ],
    ctaLabel: "Apply Free",
    ctaStyle: "outlined",
  },
  {
    name: "Pro",
    price: "$49 / month",
    fee: "2% transaction fee per order",
    features: [
      "Everything in Starter",
      "Unlimited products",
      "Custom subdomain (yourstore.hempexchanges.com)",
      "Priority search placement",
      "Analytics dashboard",
      "Shipping fulfillment enabled",
      "Featured placement eligibility",
    ],
    ctaLabel: "Apply for Pro",
    ctaStyle: "filled",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Premium",
    price: "$149 / month",
    fee: "0% transaction fee",
    features: [
      "Everything in Pro",
      "Zero transaction fees",
      "Homepage banner placement included (1x/month)",
      "Dedicated account support",
      "Early access to new platform features",
      "Multi-location support (coming soon)",
    ],
    ctaLabel: "Apply for Premium",
    ctaStyle: "outlined",
  },
];

function smoothScrollToHowItWorks(event: React.MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  document
    .getElementById("how-it-works")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function SellPage() {
  const featureColumns = [
    PLATFORM_FEATURES.slice(0, 4),
    PLATFORM_FEATURES.slice(4),
  ];

  return (
    <div className="bg-[#FFFDF8]">
      <section className="w-full bg-stone-900 py-24">
        <div className="max-w-[1120px] mx-auto px-6 md:px-10 text-center">
          <h1 className="font-display font-light text-white text-4xl md:text-6xl leading-tight">
            Your Store. Your Brand. Your Market.
          </h1>
          <p className="text-stone-400 leading-relaxed mt-6 max-w-3xl mx-auto">
            HempExchanges gives independent hemp retailers everything they need
            to sell online -- from a storefront that looks the part to a
            dashboard that runs the operation.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="bg-[#9E7E3A] text-white py-4 px-8 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors"
            >
              Apply to Sell
            </Link>
            <a
              href="#how-it-works"
              onClick={smoothScrollToHowItWorks}
              className="border border-stone-500 text-stone-300 py-4 px-8 text-xs tracking-widest uppercase hover:border-[#9E7E3A] hover:text-[#9E7E3A] transition-colors"
            >
              See How It Works
            </a>
          </div>

          <p className="text-stone-500 text-xs mt-6">
            Currently accepting applications. Approval within 48 hours.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#F5F0E8] border-y border-stone-300">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-stone-300">
            <div className="py-7 text-center">
              <p className="font-display font-light text-4xl text-[#9E7E3A]">
                10+ Years
              </p>
              <p className="text-xs text-stone-500 mt-1">In the hemp industry</p>
            </div>
            <div className="py-7 text-center">
              <p className="font-display font-light text-4xl text-[#9E7E3A]">
                48 hrs
              </p>
              <p className="text-xs text-stone-500 mt-1">
                Average store approval
              </p>
            </div>
            <div className="py-7 text-center">
              <p className="font-display font-light text-4xl text-[#9E7E3A]">
                0 Setup Fees
              </p>
              <p className="text-xs text-stone-500 mt-1">On any plan</p>
            </div>
            <div className="py-7 text-center">
              <p className="font-display font-light text-4xl text-[#9E7E3A]">
                100%
              </p>
              <p className="text-xs text-stone-500 mt-1">
                Lab-tested products required
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="w-full py-24 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <p className="text-xs uppercase tracking-widest text-[#9E7E3A]">
            The Process
          </p>
          <h2 className="font-display font-light text-4xl text-stone-800 mt-4">
            From Application to Live in Days
          </h2>

          <div className="relative mt-14">
            <div className="hidden lg:block absolute left-0 right-0 top-[58px] h-px bg-[#9E7E3A]" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((step) => (
                <article key={step.number} className="relative z-10">
                  <div className="relative h-24">
                    <p className="font-display font-light text-[92px] leading-none text-[#9E7E3A]/30">
                      {step.number}
                    </p>
                  </div>
                  <h3 className="font-display font-light text-3xl text-stone-800 mt-4">
                    {step.title}
                  </h3>
                  <p className="text-sm text-stone-500 leading-relaxed mt-3">
                    {step.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F5F0E8] py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <p className="text-xs uppercase tracking-widest text-[#9E7E3A]">
            Platform Features
          </p>
          <h2 className="font-display font-light text-4xl text-stone-800 mt-4 mb-10">
            Everything Built In. Nothing Bolted On.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featureColumns.map((column, columnIndex) => (
              <div key={columnIndex} className="space-y-4">
                {column.map((feature) => (
                  <div key={feature.text} className="flex items-start gap-3">
                    <Check size={16} className="text-[#9E7E3A] mt-0.5 shrink-0" />
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {feature.text}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-24">
        <div className="max-w-[1220px] mx-auto px-6 md:px-10">
          <p className="text-xs uppercase tracking-widest text-[#9E7E3A]">
            Pricing
          </p>
          <h2 className="font-display font-light text-4xl text-stone-800 mt-4">
            Simple Plans. No Surprises.
          </h2>
          <p className="text-stone-500 mt-4">No setup fees on any plan. Pay as you grow.</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <article
                key={plan.name}
                className={`relative bg-[#FFFDF8] border border-stone-200 flex flex-col ${
                  plan.highlighted ? "border-[#9E7E3A] shadow-md" : ""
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
                  <p className="text-3xl text-stone-800 mt-3 font-display font-light">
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

                  <Link
                    href="/register"
                    className={`mt-8 text-center py-4 px-6 text-xs tracking-widest uppercase transition-colors ${
                      plan.ctaStyle === "filled"
                        ? "bg-[#9E7E3A] text-white hover:bg-[#8a6d31]"
                        : "border border-[#9E7E3A] text-[#9E7E3A] hover:bg-[#9E7E3A] hover:text-white"
                    }`}
                  >
                    {plan.ctaLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="text-xs text-stone-500 text-center mt-8 leading-relaxed">
            All plans require store approval. Transaction fees apply to completed
            orders only. You can upgrade or downgrade at any time.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#F5F0E8] py-24">
        <div className="max-w-[980px] mx-auto px-6 md:px-10">
          <p className="text-xs uppercase tracking-widest text-[#9E7E3A]">
            Compliance
          </p>
          <h2 className="font-display font-light text-4xl text-stone-800 mt-4">
            We Take This Seriously So You Don&apos;t Have To Alone
          </h2>

          <div className="space-y-6 mt-8 text-stone-600 leading-relaxed">
            <p>
              Every store on HempExchanges is reviewed before going live. We
              require lab-tested products with accessible COA documentation on
              every listing. This isn&apos;t a checkbox -- it&apos;s the standard that
              protects our sellers and builds trust with buyers.
            </p>
            <p>
              Hemp retail exists in a regulated space. We stay current on
              federal and state compliance requirements so our platform reflects
              them. Selling here means you&apos;re selling somewhere that takes that
              seriously.
            </p>
          </div>

          <p className="text-xs text-stone-400 mt-8 leading-relaxed">
            HempExchanges does not provide legal compliance advice. Sellers are
            responsible for compliance with all applicable laws in their
            jurisdiction.
          </p>
        </div>
      </section>

      <section className="w-full bg-stone-900 py-24">
        <div className="max-w-[920px] mx-auto px-6 md:px-10 text-center">
          <h2 className="font-display font-light text-4xl text-white">
            Ready to Bring Your Store to the Exchange?
          </h2>
          <p className="text-stone-400 mt-4 leading-relaxed">
            Applications take less than five minutes. Approval within 48 hours.
            Your store live within the week.
          </p>

          <Link
            href="/register"
            className="inline-block mt-8 bg-[#9E7E3A] text-white hover:bg-[#8a6d31] py-4 px-10 text-xs tracking-widest uppercase transition-colors"
          >
            Apply to Sell Now
          </Link>
        </div>
      </section>
    </div>
  );
}
