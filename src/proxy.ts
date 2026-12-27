import { NextResponse, type NextRequest } from "next/server";
import { wantsMarkdown } from "@/lib/markdown-negotiation";
import { site } from "@/lib/site";

// English keeps the original URLs (/retirement-visa/). Other languages live under /th/, /ru/, /zh/, /ko/.
// Internally every page is under app/[lang], so un-prefixed paths are rewritten to /en/...
const PREFIXED = /^\/(th|ru|zh|ko)(\/|$)/;
const LLMS_LINK_HEADER = `<${site.url}/llms.txt>; rel="llms-txt"`;

function withAgentHeaders(res: NextResponse): NextResponse {
  const existingVary = res.headers.get("Vary") || "";
  const parts = existingVary.split(",").map((s) => s.trim()).filter(Boolean);
  if (!parts.some((p) => p.toLowerCase() === "accept")) {
    parts.push("Accept");
  }
  res.headers.set("Vary", parts.join(", "));
  res.headers.set("Link", LLMS_LINK_HEADER);
  return res;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Serve Markdown directly when AI agents send `Accept: text/markdown`
  // (before trailing-slash/locale redirects so `/` and 404 probes return 200/404 directly).
  const isRsc = Boolean(request.headers.get("rsc") || request.headers.get("next-router-prefetch"));
  if (wantsMarkdown(request.headers.get("accept"), isRsc)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-markdown-path", pathname);
    const mdUrl = request.nextUrl.clone();
    mdUrl.pathname = "/api/markdown/";
    mdUrl.search = "";
    return withAgentHeaders(
      NextResponse.rewrite(mdUrl, { request: { headers: requestHeaders } }),
    );
  }

  // Site URLs end with a slash (/retirement-visa/), as on the original WordPress site.
  if (!pathname.endsWith("/")) {
    // A plain URL: NextURL would format the path back without the slash.
    const url = new URL(request.url);
    url.pathname = `${pathname}/`;
    return withAgentHeaders(NextResponse.redirect(url, 308));
  }

  if (PREFIXED.test(pathname)) return withAgentHeaders(NextResponse.next());

  // /en/... is the same page as /... : redirect so there is only one English URL.
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return withAgentHeaders(NextResponse.redirect(url, 308));
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname}`;
  return withAgentHeaders(NextResponse.rewrite(url));
}

export const config = {
  // Skip Next internals, static assets, and metadata text/xml routes.
  matcher: [
    "/((?!_next|api|keystatic|images|brand|icon\\.png|favicon\\.ico|sitemap\\.xml|robots\\.txt|llms\\.txt|llms-full\\.txt|.*\\.(?:png|jpg|jpeg|webp|gif|svg|ico|woff2?|ttf|css|js|map|txt|xml|json|webmanifest)$).*)",
  ],
};
