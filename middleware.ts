import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const DOMAIN = process.env.NEXT_PUBLIC_SITE_DOMAIN ?? "omagency.in";
const WWW_HOST = `www.${DOMAIN}`;

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const { pathname, search } = request.nextUrl;

  if (
    host.includes("localhost") ||
    host.includes("127.0.0.1") ||
    host.endsWith(".vercel.app")
  ) {
    return NextResponse.next();
  }

  if (host === DOMAIN || (!host.startsWith("www.") && host.endsWith(DOMAIN))) {
    const url = new URL(`https://${WWW_HOST}${pathname}${search}`);
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|logo.png|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
