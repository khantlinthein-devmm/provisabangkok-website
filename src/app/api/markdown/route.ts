import { type NextRequest } from "next/server";
import { renderMarkdownForPath } from "@/lib/markdown-negotiation";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const path = request.headers.get("x-markdown-path") || request.nextUrl.searchParams.get("path") || "/";
  const { status, markdown } = await renderMarkdownForPath(path);
  return new Response(markdown, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Vary": "Accept",
      "Link": `<${site.url}/llms.txt>; rel="llms-txt"`,
      "Cache-Control": status === 200 ? "public, max-age=3600" : "no-store",
    },
  });
}
