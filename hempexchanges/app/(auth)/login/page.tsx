"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/" className="font-display italic text-[#9E7E3A] text-3xl font-light tracking-wide">
            HempExchanges
          </Link>
          <p className="text-stone-500 text-sm mt-3 tracking-widest uppercase">
            Seller Dashboard
          </p>
        </div>

        <div className="border border-stone-200 bg-white p-8">
          <h1 className="font-display font-light text-2xl text-stone-800 mb-6">
            Sign In
          </h1>

          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5">
            <div>
              <label className="text-xs uppercase tracking-widest text-stone-500 block mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border border-stone-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors w-full"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-widest text-stone-500 block mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="border border-stone-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#9E7E3A] transition-colors w-full"
              />
            </div>

            {error && (
              <p className="text-xs text-red-600 border border-red-200 bg-red-50 px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#9E7E3A] text-white py-4 text-xs tracking-widest uppercase hover:bg-[#8a6d31] transition-colors disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p className="text-center text-xs text-stone-500 mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-[#9E7E3A] hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
