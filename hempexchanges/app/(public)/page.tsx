const TRUST_ITEMS = [
  { value: "20+", label: "Verified Stores" },
  { value: "100%", label: "Lab Tested Products" },
  { value: "Local", label: "Miami-Dade Only" },
];

export default function HomePage() {
  return (
    <>
      {/* ─── SECTION 1: HERO ─── */}
      <section className="flex h-screen">
        {/* Left 60% */}
        <div
          className="flex flex-col justify-center px-16 md:px-24 bg-section-light"
          style={{
            flex: "0 0 60%",
            borderRight: "1px solid #E8E0D0",
          }}
        >
          <p className="eyebrow">Premium Hemp Marketplace</p>
          <span className="gold-line mt-4 mb-8" />
          <h1 className="font-display font-light text-5xl md:text-6xl tracking-wide leading-tight text-ink-warm">
            Where Quality Hemp<br />Finds Its Home
          </h1>
          <p
            className="font-sans font-light text-lg leading-relaxed mt-6 max-w-md"
            style={{ color: "#5C5448" }}
          >
            Discover verified dispensaries and premium hemp products curated
            for discerning buyers across Miami-Dade.
          </p>
          <div className="flex gap-4 mt-10 flex-wrap">
            <a href="/browse" className="btn-primary">Browse Products</a>
            <a href="/stores/cannavibes" className="btn-ghost">
              Visit CannaVibe
            </a>
          </div>
        </div>

        {/* Right 40% */}
        <div
          className="flex items-center justify-center"
          style={{ flex: "0 0 40%", backgroundColor: "#F5F0E8" }}
        >
          <span
            className="font-display italic leading-none select-none"
            style={{
              fontSize: "12rem",
              color: "#E8E0D0",
              fontFamily: "var(--font-playfair), Georgia, serif",
            }}
          >
            HE
          </span>
        </div>
      </section>

      {/* ─── SECTION 2: TRUST BAR ─── */}
      <section
        className="py-6"
        style={{
          backgroundColor: "#FFFDF8",
          borderTop: "1px solid #E8E0D0",
          borderBottom: "1px solid #E8E0D0",
        }}
      >
        <div className="flex justify-center gap-16 flex-wrap">
          {TRUST_ITEMS.map((item) => (
            <div key={item.label} className="text-center">
              <p
                className="font-display font-light text-2xl"
                style={{
                  color: "#1C1C1C",
                  fontFamily: "var(--font-playfair), Georgia, serif",
                }}
              >
                {item.value}
              </p>
              <p className="eyebrow text-[#9E7E3A] text-xs mt-1">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SECTION 3: FEATURED STORE ─── */}
      <section className="flex min-h-[500px]">
        {/* Left half */}
        <div
          className="flex-1 flex items-center justify-center"
          style={{ backgroundColor: "#3C5A3E" }}
        >
          <span
            className="font-display italic leading-none select-none"
            style={{
              fontSize: "10rem",
              color: "#C5A54E",
              fontFamily: "var(--font-playfair), Georgia, serif",
            }}
          >
            CV
          </span>
        </div>

        {/* Right half */}
        <div
          className="flex-1 flex flex-col justify-center px-16 py-24"
          style={{ backgroundColor: "#F5F0E8" }}
        >
          <p className="eyebrow">Featured Store</p>
          <span className="gold-line mt-4 mb-6" />
          <h2
            className="font-display font-light text-4xl tracking-wide"
            style={{
              color: "#1C1C1C",
              fontFamily: "var(--font-playfair), Georgia, serif",
            }}
          >
            CannaVibe
          </h2>
          <p
            className="font-sans font-light text-base leading-relaxed mt-4 max-w-sm"
            style={{ color: "#5C5448" }}
          >
            Miami&apos;s premier hemp destination. Dispensary-grade flower,
            vapes, and edibles — crafted with precision, tested for purity.
          </p>
          <a
            href="/stores/cannavibes"
            className="btn-primary"
            style={{ marginTop: "2rem", display: "inline-block", width: "fit-content" }}
          >
            Visit Store
          </a>
        </div>
      </section>

      {/* ─── SECTION 4: RETAILER CTA ─── */}
      <section
        className="py-24 text-center bg-section-cream"
        style={{
          borderTop: "1px solid #E8E0D0",
          borderBottom: "1px solid #E8E0D0",
        }}
      >
        <p className="eyebrow text-[#9E7E3A]">Join The Marketplace</p>
        <h2
          className="font-display font-light text-4xl tracking-wide mt-4 text-ink-warm"
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
          }}
        >
          Are You a Hemp Retailer?
        </h2>
        <span className="gold-line gold-line-center mt-6 mb-8" />
        <p
          className="font-sans font-light text-base max-w-md mx-auto leading-relaxed"
          style={{ color: "#5C5448" }}
        >
          List your store on HempExchanges and reach thousands of verified
          buyers across Miami-Dade.
        </p>
        <div style={{ marginTop: "2rem" }}>
          <a href="/register" className="btn-ghost">
            Apply Now
          </a>
        </div>
      </section>
    </>
  );
}
