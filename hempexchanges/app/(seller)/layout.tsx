"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
} from "lucide-react";

type SellerLayoutProps = {
  children: React.ReactNode;
};

const NAV_LINKS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/products", label: "Products", icon: Package },
  { href: "/dashboard/orders", label: "Orders", icon: ShoppingCart },
  {
    href: "/dashboard/store-settings",
    label: "Store Settings",
    icon: Settings,
  },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
];

export default function SellerLayout({ children }: SellerLayoutProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8]">
      <aside className="fixed left-0 top-0 h-screen w-64 bg-[#F5F0E8] border-r border-stone-200 pt-28">
        <div className="px-6 mb-8">
          <p className="font-display font-light text-xl text-stone-800">
            Seller Panel
          </p>
          <p className="text-xs uppercase tracking-widest text-stone-400 mt-1">
            HempExchanges
          </p>
        </div>

        <nav className="flex flex-col">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            const Icon = link.icon;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-6 py-3 border-l-2 text-sm transition-colors ${
                  active
                    ? "border-[#9E7E3A] text-[#9E7E3A]"
                    : "border-transparent text-stone-600 hover:text-stone-800"
                }`}
              >
                <Icon size={16} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="ml-64 min-h-screen bg-[#FFFDF8]">
        <header className="border-b border-stone-200 bg-[#FFFDF8] px-10 py-6 flex items-center justify-between">
          <h1 className="font-display font-light text-3xl text-stone-800">
            CannaVibe Dashboard
          </h1>
          <button
            type="button"
            className="border border-[#9E7E3A] text-[#9E7E3A] py-3 px-5 text-xs tracking-widest uppercase hover:bg-[#9E7E3A]/5 transition-colors flex items-center gap-2"
          >
            <LogOut size={14} />
            Logout
          </button>
        </header>

        <main className="px-10 py-10">{children}</main>
      </div>
    </div>
  );
}
