import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedPrefixes = ["/dashboard", "/upload", "/uploads", "/analysis", "/chat", "/progress", "/settings", "/subscribe"];
const authPrefixes = ["/login", "/signup", "/forgot-password"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = Boolean(request.cookies.get("metabaline_session")?.value);

  if (protectedPrefixes.some((prefix) => pathname.startsWith(prefix)) && !hasSession) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (authPrefixes.some((prefix) => pathname.startsWith(prefix)) && hasSession) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/upload/:path*", "/uploads/:path*", "/analysis/:path*", "/chat/:path*", "/progress/:path*", "/settings/:path*", "/subscribe/:path*", "/login", "/signup", "/forgot-password"]
};
