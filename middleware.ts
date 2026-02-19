// middleware.ts
import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/seller",
  "/seller/dashboard",
  "/buyer",
  "/account",
  "/orders",
];

function isFileRequest(pathname: string) {
  return /\.[a-zA-Z0-9]+$/.test(pathname);
}

function isBypassedPath(pathname: string) {
  if (pathname.startsWith("/_next")) return true;
  if (pathname.startsWith("/api")) return true;

  if (pathname === "/favicon.ico") return true;
  if (pathname === "/robots.txt") return true;
  if (pathname === "/sitemap.xml") return true;

  // common static/file requests
  if (isFileRequest(pathname)) return true;

  return false;
}

function isProtectedPath(pathname: string) {
  return PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function isAdminPath(pathname: string) {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

function buildLoginRedirect(req: NextRequest) {
  const next = `${req.nextUrl.pathname}${req.nextUrl.search}`;
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("next", next);
  return NextResponse.redirect(url);
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Bypass static assets, api routes, and obvious file requests
  if (isBypassedPath(pathname)) {
    return NextResponse.next();
  }

  // Only enforce auth for protected/admin routes; otherwise pass through
  const needsAuth = isProtectedPath(pathname) || isAdminPath(pathname);
  if (!needsAuth) {
    return NextResponse.next();
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Fail gracefully if env not set (do not block dev)
  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.next();
  }

  // Important: reuse the same response instance so Supabase can set cookies
  const res = NextResponse.next();

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name) {
        return req.cookies.get(name)?.value;
      },
      set(name, value, options) {
        // Update both request cookies (in-memory) and response cookies (to client)
        req.cookies.set({ name, value, ...options });
        res.cookies.set({ name, value, ...options });
      },
      remove(name, options) {
        req.cookies.set({ name, value: "", ...options });
        res.cookies.set({ name, value: "", ...options });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return buildLoginRedirect(req);
  }

  if (isAdminPath(pathname)) {
    const role =
      (user.app_metadata as any)?.role ??
      (user.user_metadata as any)?.role;

    if (role !== "admin") {
      const url = req.nextUrl.clone();
      url.pathname = "/";
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  return res;
}

export const config = {
  matcher: ["/:path*"],
};
