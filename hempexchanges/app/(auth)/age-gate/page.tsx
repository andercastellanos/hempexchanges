"use client";

import { useRouter } from "next/navigation";

export default function AgeGatePage() {
  const router = useRouter();

  function handleEnter() {
    document.cookie = "age_verified=true; max-age=31536000; path=/";
    router.push("/");
  }

  function handleExit() {
    window.location.href = "https://www.google.com";
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center px-4"
      style={{ backgroundColor: "#1E1A14" }}
    >
      <div className="w-full max-w-3xl">
        <div className="flex items-center justify-center">
          <span
            className="font-display italic font-light text-[#F5F0E8] text-3xl tracking-wide"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Hemp
          </span>
          <span className="mx-4 h-6 w-px bg-[#9E7E3A] inline-block" />
          <span
            className="font-sans font-light text-[#9E7E3A] text-3xl tracking-widest uppercase"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Exchanges
          </span>
        </div>

        <span className="block w-16 h-px bg-[#9E7E3A] mx-auto my-10" />

        <h1
          className="font-display font-light text-[#F5F0E8] text-2xl md:text-3xl text-center tracking-[4px] uppercase"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          You Must Be 21 or Older to Enter
        </h1>

        <p className="font-sans font-light text-[#5C5448] text-sm text-center tracking-wide max-w-md mx-auto mt-4 mb-10">
          By entering you confirm you are of legal age to purchase hemp products.
        </p>

        <div className="flex gap-4 justify-center">
          <button onClick={handleEnter} className="btn-primary">
            Enter
          </button>
          <button onClick={handleExit} className="btn-ghost btn-ghost-light">
            Exit
          </button>
        </div>
      </div>
    </div>
  );
}
