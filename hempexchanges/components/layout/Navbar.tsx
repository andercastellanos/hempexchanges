"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, ShoppingBag } from "lucide-react";
import CartDrawer from "@/components/checkout/CartDrawer";
import { useCart } from "@/hooks/useCart";
import { useCartDrawer } from "@/hooks/useCartDrawer";

const NAV_LINKS = [
  { href: "/marketplace", label: "Marketplace" },
  { href: "/stores", label: "Stores" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCart((state) => state.itemCount());
  const open = useCartDrawer((state) => state.open);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        className="fixed top-0 w-full z-50 transition-all duration-300"
        style={{
          backgroundColor: "#FFFDF8",
          borderBottom: scrolled ? "1px solid #C8B99A" : "1px solid #E8E0D0",
          boxShadow: scrolled ? "0 4px 24px rgba(30,26,20,0.08)" : "none",
        }}
      >
        <nav className="max-w-[1400px] mx-auto px-8 h-[80px] flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center"
            aria-label="HempExchanges Home"
          >
            <span
              className="font-display italic font-light text-[#1C1C1C] text-xl tracking-wide"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Hemp
            </span>
            <span className="mx-3 h-4 w-px bg-[#E8E0D0] inline-block" />
            <span
              className="font-sans font-light text-[#9E7E3A] text-xl tracking-widest uppercase"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Exchanges
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-12">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm font-light tracking-widest uppercase text-[#5C5448] hover:text-[#9E7E3A] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center">
            <Link
              href="/sell"
              className="eyebrow mr-6 !text-[#5C5448] hover:!text-[#9E7E3A] transition-colors duration-200"
            >
              Start Selling
            </Link>
            <Link
              href="/marketplace"
              className="btn-primary !px-5 !py-2 !text-xs !tracking-widest"
            >
              Shop Now
            </Link>
          </div>

          <button onClick={open} className="relative p-1" aria-label="Open cart">
            <ShoppingBag size={20} className="text-stone-700" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#9E7E3A] text-white text-[10px] flex items-center justify-center rounded-full">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </button>

          <button
            className="md:hidden text-[#1C1C1C] p-1"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle menu"
          >
            <Menu size={22} />
          </button>
        </nav>

        {mobileOpen && (
          <div
            id="mobile-nav"
            className="md:hidden px-8 py-6 border-t"
            style={{
              backgroundColor: "#FFFDF8",
              borderColor: "#E8E0D0",
            }}
          >
            <div className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-sans text-sm font-light tracking-widest uppercase text-[#5C5448] hover:text-[#9E7E3A] transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <CartDrawer />
    </>
  );
}
