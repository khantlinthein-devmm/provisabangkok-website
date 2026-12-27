import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the same URL style as the original WordPress site (e.g. /retirement-visa/)
  trailingSlash: true,
  // The trailing-slash redirect is done in src/proxy.ts instead, so it skips /keystatic/:
  // the editor treats a trailing slash as an extra (unknown) page and shows "Not found".
  skipTrailingSlashRedirect: true,
  // Keystatic opens the editor on 127.0.0.1 during `npm run dev` (needed for GitHub sign-in).
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    // Old WordPress pages, plus URLs used by earlier drafts of this site.
    return [
      { source: "/blog-2", destination: "/blog/", permanent: true },
      { source: "/category/blog", destination: "/blog/", permanent: true },
      { source: "/visas", destination: "/service/", permanent: true },
      { source: "/services", destination: "/service/", permanent: true },
      { source: "/contact", destination: "/contact-us/", permanent: true },
      { source: "/ltr-visa", destination: "/long-term-resident-visa/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/((?!_next|api|keystatic).*)",
        headers: [
          { key: "Vary", value: "Accept" },
          { key: "Link", value: '<https://provisabangkok.com/llms.txt>; rel="llms-txt"' },
        ],
      },
    ];
  },
};

export default nextConfig;
