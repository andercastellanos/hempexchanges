import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Stores | HempExchanges",
  description:
    "Discover verified hemp stores on HempExchanges. Currently featuring CannaVibe.",
};

export default function StoresPage() {
  return (
    <>
      <section className="bg-[#1E1A14] py-16 px-8 text-center">
        <p className="eyebrow text-[#9E7E3A]">Verified Retail Partners</p>
        <h1 className="font-display font-light text-[#F5F0E8] text-4xl tracking-wide mt-3">
          Explore Hemp Stores
        </h1>
        <span className="gold-line gold-line-center mt-6" />
        <p className="font-sans font-light text-sm text-[#5C5448] mt-6 max-w-xl mx-auto">
          We are launching with a curated partner lineup. Additional verified
          stores will be added soon.
        </p>
      </section>

      <section className="bg-[#FFFDF8] py-16 px-8">
        <div className="max-w-[1200px] mx-auto">
          <p className="eyebrow text-[#9E7E3A] mb-4">Available Now</p>

          <article className="border border-[#E8E0D0] bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr]">
              <div className="bg-[#F5F0E8] min-h-[260px] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#E8E0D0]">
                <span className="font-display italic text-[#9E7E3A] text-7xl select-none">
                  CV
                </span>
              </div>

              <div className="p-8">
                <p className="eyebrow text-[#9E7E3A]">CannaVibe - Doral, FL</p>
                <h2 className="font-display font-light text-[#1C1C1C] text-3xl tracking-wide mt-3">
                  CannaVibe
                </h2>
                <span className="gold-line mt-4 mb-6" />
                <p className="font-sans font-light text-sm text-[#5C5448] leading-relaxed max-w-2xl">
                  Miami&apos;s premier hemp destination with premium flower, vapes,
                  and edibles. Every product is selected for quality and
                  transparency, with third-party lab testing for consistency and
                  compliance.
                </p>

                <div className="flex flex-wrap gap-3 mt-6">
                  <span className="border border-[#E8E0D0] text-[#5C5448] text-[10px] tracking-widest uppercase px-3 py-1 font-sans">
                    Premium Tier
                  </span>
                  <span className="border border-[#E8E0D0] text-[#5C5448] text-[10px] tracking-widest uppercase px-3 py-1 font-sans">
                    Lab Tested
                  </span>
                  <span className="border border-[#E8E0D0] text-[#5C5448] text-[10px] tracking-widest uppercase px-3 py-1 font-sans">
                    21+ Only
                  </span>
                </div>

                <div className="mt-8">
                  <Link href="/stores/cannavibes" className="btn-primary">
                    Visit CannaVibe
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
