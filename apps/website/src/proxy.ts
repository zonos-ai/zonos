import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

import { getDashboardOrigin } from "./lib/dashboard";

const withClerk = clerkMiddleware(async (auth, request) => {
  if (request.nextUrl.pathname !== "/" || !getDashboardOrigin()) return;

  const { isAuthenticated } = await auth();
  if (isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url), {
      status: 307,
      headers: { "Cache-Control": "private, no-store" },
    });
  }
});

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname, search } = request.nextUrl;
  if (process.env.NODE_ENV === "development" && pathname.startsWith("/@fs/")) {
    // Astro chooses its JS/CSS transformer using bare query flags. Next's
    // external rewrites serialize those flags with "=" and return raw source.
    const origin = new URL(process.env.DOCS_ORIGIN || "http://127.0.0.1:3002");
    const moduleUrl = new URL(pathname + search.replace(/=(?=&|$)/g, ""), origin);
    return fetch(moduleUrl, { headers: { accept: request.headers.get("accept") ?? "*/*" } });
  }
  return withClerk(request, event);
}

export const config = {
  matcher: [
    "/((?!(?:docs|blog|dashboard|api/docs)(?:/|$)|_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|avif|png|gif|svg|ico|ttf|woff2?|webmanifest)).*)",
    "/__clerk/(.*)",
    "/@fs/:module*",
  ],
};
