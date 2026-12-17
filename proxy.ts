import { NextResponse, type NextRequest } from "next/server";
import { homeOnlyPreview } from "@/lib/site";

/** While the new theme is being approved, only the home page is open. Switch off in lib/site.ts. */
export function proxy(request: NextRequest) {
  if (!homeOnlyPreview || request.nextUrl.pathname === "/") return NextResponse.next();
  return NextResponse.redirect(new URL("/", request.url), 307);
}

export const config = {
  // Pages only: skip Next's own files, images and anything with a file extension (robots.txt, sitemap.xml, icons).
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
