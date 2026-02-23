import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-[#FFFDF8]">
      <section className="w-full bg-[#F5F0E8] py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-center">
          <h1 className="font-display font-light text-4xl md:text-6xl text-stone-800 leading-tight">
            A Decade of Craft. A Vision for Everyone.
          </h1>
          <p className="mt-6 text-sm md:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
            From a small shop in Redding, California to a platform built for
            growers, sellers, and seekers everywhere.
          </p>
          <span className="block w-20 h-px bg-[#9E7E3A] mx-auto mt-8" />
        </div>
      </section>

      <section className="w-full py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-[62%_38%] gap-12 items-start">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#9E7E3A]">
              Our Story
            </p>
            <h2 className="font-display font-light text-4xl text-stone-800 mt-4 mb-8">
              Ten Years in the Making
            </h2>
            <div className="space-y-6 text-stone-600 leading-relaxed">
              <p>
                What started as a single storefront in Redding, California over
                ten years ago has grown into something we never could have
                predicted -- but always believed was possible. We came up in a
                time when hemp was misunderstood, the regulations were murky,
                and the market was fragmented. We built anyway.
              </p>
              <p>
                Over the years we learned what great hemp retail actually looks
                like. It looks like trust. It looks like lab reports you can
                actually read, products you can actually stand behind, and
                customers who come back not because they have to but because
                they want to. That standard is what we carry into everything we
                build.
              </p>
              <p>
                HempExchanges is our answer to a simple question: what if every
                hemp retailer -- no matter where they are -- could operate with
                that same standard? This platform exists to give sellers the
                tools to grow and buyers the confidence to shop.
              </p>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:min-h-[420px] flex items-center justify-center">
            <span className="font-display font-light text-[140px] md:text-[180px] leading-none text-[#9E7E3A]/20 select-none">
              10
            </span>
            <span className="absolute font-display font-light text-5xl text-stone-800">
              Years
            </span>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F5F0E8] py-24">
        <div className="max-w-[1000px] mx-auto px-6 md:px-10 text-center">
          <p className="text-xs uppercase tracking-widest text-[#9E7E3A]">
            Our Mission
          </p>
          <h2 className="font-display font-light text-4xl text-stone-800 mt-4">
            Built to Help Everyone Expand
          </h2>
          <p className="mt-6 text-stone-600 leading-relaxed max-w-3xl mx-auto">
            We didn&apos;t build a marketplace just for buyers. We built it for
            the sellers too -- the small operators, the craft growers, the
            people who have been doing this right for years and deserve a
            platform that reflects that.
          </p>
        </div>
      </section>

      <section className="w-full py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="bg-[#F5F0E8]">
            <div className="h-px bg-[#9E7E3A]" />
            <div className="p-8">
              <h3 className="font-display font-light text-3xl text-stone-800">
                Transparency
              </h3>
              <p className="mt-4 text-sm text-stone-600 leading-relaxed">
                Every product on HempExchanges comes with a lab report. No
                guessing. No fine print. Just clean, honest products.
              </p>
            </div>
          </article>

          <article className="bg-[#F5F0E8]">
            <div className="h-px bg-[#9E7E3A]" />
            <div className="p-8">
              <h3 className="font-display font-light text-3xl text-stone-800">
                Access
              </h3>
              <p className="mt-4 text-sm text-stone-600 leading-relaxed">
                Whether you&apos;re a buyer in Miami or a seller in Redding, this
                platform was built to meet you where you are and help you go
                further.
              </p>
            </div>
          </article>

          <article className="bg-[#F5F0E8]">
            <div className="h-px bg-[#9E7E3A]" />
            <div className="p-8">
              <h3 className="font-display font-light text-3xl text-stone-800">
                Community
              </h3>
              <p className="mt-4 text-sm text-stone-600 leading-relaxed">
                Ten years taught us that the hemp industry grows strongest when
                the people in it look out for each other. That&apos;s the culture
                we&apos;re bringing to every store on this platform.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="w-full py-24 border-t border-stone-200">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#9E7E3A]">
              Where We Started
            </p>
            <h2 className="font-display font-light text-4xl text-stone-800 mt-4 mb-6">
              Redding, California
            </h2>
            <p className="text-stone-600 leading-relaxed max-w-xl">
              Northern California is where we learned the trade. It&apos;s where we
              made our mistakes, found our standards, and decided this industry
              deserved better infrastructure. We carry that origin into every
              decision we make.
            </p>
          </div>

          <div className="bg-[#F5F0E8] border border-stone-200 min-h-[280px] flex items-center justify-center px-8 py-10">
            <div className="text-center">
              <p className="font-display italic font-light text-4xl text-stone-500">
                Redding, CA
              </p>
              <div className="flex items-center justify-center gap-3 my-5">
                <span className="h-px w-16 bg-[#9E7E3A]" />
                <span className="text-[#9E7E3A] text-lg">-&gt;</span>
                <span className="h-px w-16 bg-[#9E7E3A]" />
              </div>
              <p className="font-display italic font-light text-4xl text-stone-500">
                Miami, FL
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-stone-900 py-24">
        <div className="max-w-[980px] mx-auto px-6 md:px-10 text-center">
          <h2 className="font-display font-light text-4xl text-white">
            Ready to Be Part of It?
          </h2>
          <p className="text-stone-400 mt-4 leading-relaxed">
            Browse the marketplace or apply to bring your store to HempExchanges.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/browse"
              className="border border-[#9E7E3A] text-[#9E7E3A] py-4 px-8 text-xs tracking-widest uppercase hover:bg-[#9E7E3A] hover:text-white transition-colors"
            >
              Browse Products
            </Link>
            <Link
              href="/register"
              className="bg-[#9E7E3A] text-white py-4 px-8 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors"
            >
              Open Your Store
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
