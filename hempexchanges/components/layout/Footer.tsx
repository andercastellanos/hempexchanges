import Link from "next/link";

const MARKETPLACE_LINKS = [
  { href: "/browse", label: "Browse Products" },
  { href: "/stores", label: "All Stores" },
  { href: "/browse#categories", label: "Categories" },
  { href: "/browse?sort=newest", label: "New Arrivals" },
];

const SELLER_LINKS = [
  { href: "/sell", label: "Start Selling" },
  { href: "/sell", label: "Pricing Plans" },
  { href: "/dashboard", label: "Seller Dashboard" },
  { href: "/help", label: "Help Center" },
];

const LEGAL_LINKS = [
  { href: "/legal/terms", label: "Terms of Service" },
  { href: "/legal/privacy", label: "Privacy Policy" },
  { href: "/legal/age-verification", label: "Age Verification Policy" },
];

export default function Footer() {
  return (
    <footer className="bg-section-cream text-ink-warm border-t border-warm-border">
      {/* Top section */}
      <div className="max-w-[1400px] mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Column 1 — Brand */}
          <div>
            <Link href="/" className="flex items-center" aria-label="HempExchanges Home">
              <span className="font-display italic font-light text-ink-warm text-xl tracking-wide">
                Hemp
              </span>
              <span className="mx-3 h-4 w-px bg-warm-border inline-block" />
              <span className="font-sans font-light text-[#9E7E3A] text-xl tracking-widest uppercase">
                Exchanges
              </span>
            </Link>
            <p className="font-sans font-light text-[#5C5448] text-sm leading-relaxed mt-6 max-w-xs">
              Miami-Dade&apos;s premium hemp marketplace. Connecting buyers with verified dispensaries since 2025.
            </p>
            <span className="gold-line mt-8" />
          </div>

          {/* Column 2 — Marketplace */}
          <div>
            <p className="eyebrow text-[#9E7E3A] mb-6">Marketplace</p>
            <ul className="flex flex-col">
              {MARKETPLACE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block font-sans font-light text-sm text-cannavibe-green hover:text-gold transition-colors py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Sellers */}
          <div>
            <p className="eyebrow text-[#9E7E3A] mb-6">For Sellers</p>
            <ul className="flex flex-col">
              {SELLER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block font-sans font-light text-sm text-cannavibe-green hover:text-gold transition-colors py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Legal & Contact */}
          <div>
            <p className="eyebrow text-[#9E7E3A] mb-6">Legal</p>
            <ul className="flex flex-col">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block font-sans font-light text-sm text-cannavibe-green hover:text-gold transition-colors py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-[#5C5448] leading-relaxed">
              All products contain less than 0.3% Δ9-THC. Must be 21+ to purchase.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-warm-border">
        <div className="max-w-[1400px] mx-auto px-8 py-6 flex justify-between items-center flex-wrap gap-4">
          <p className="text-xs text-[#5C5448]">
            © 2025 HempExchanges. All rights reserved.
          </p>
          <p className="text-xs text-[#5C5448]">
            Miami, FL · Doral · hemp marketplace
          </p>
        </div>
      </div>
    </footer>
  );
}
