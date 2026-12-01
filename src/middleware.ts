import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const PROTECTED = ["/dashboard", "/report", "/validate", "/billing", "/compare", "/competitors", "/settings", "/print"];
const AUTH_PAGES = ["/sign-in", "/sign-up"];

async function isValid(token: string | undefined) {
  if (!token) return false;
  const secret = process.env.JWT_SECRET || (process.env.NODE_ENV !== "production" ? "dev-only-insecure-secret-change-me-please-32+" : "");
  if (!secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtected = PROTECTED.some((r) => path === r || path.startsWith(`${r}/`));
  const isAuthPage = AUTH_PAGES.some((r) => path.startsWith(r));
  if (!isProtected && !isAuthPage) return NextResponse.next();

  const token = req.cookies.get("token")?.value;
  const valid = await isValid(token);

  if (isProtected && !valid) {
    const url = new URL("/sign-in", req.url);
    url.searchParams.set("next", path + req.nextUrl.search);
    const res = NextResponse.redirect(url);
    if (token) res.cookies.delete("token");
    return res;
  }
  if (isAuthPage && valid) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/report/:path*",
    "/validate/:path*",
    "/billing/:path*",
    "/compare/:path*",
    "/competitors/:path*",
    "/settings/:path*",
    "/print/:path*",
    "/sign-in",
    "/sign-up",
  ],
};
