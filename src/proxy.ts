import { NextResponse, type NextRequest } from "next/server";

/**
 * Temporary launch gate: redirects secondary pages to `/work-in-progress` while keeping
 * `/` and `/admin` live. Remove a route from `config.matcher` (or delete this file) to unlock.
 */
export function proxy(request: NextRequest) {
  const segment = request.nextUrl.pathname.split("/").filter(Boolean)[0] || "";
  const url = new URL("/work-in-progress", request.url);
  if (segment) url.searchParams.set("from", segment);
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: [
    "/work",
    "/work/:path*",
    "/about",
    "/about/:path*",
    "/books",
    "/books/:path*",
    "/now",
    "/now/:path*",
    "/calendar",
    "/calendar/:path*",
    "/contact",
    "/contact/:path*",
  ],
};
