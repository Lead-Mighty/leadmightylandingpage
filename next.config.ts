import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Each language has its own root layout (app/(en), app/zh-hant), so a URL
  // that matches neither gets app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // The same site at leadmightylandingpage.vercel.app (and on localhost) is a
  // duplicate of www.leadmighty.com, and Vercel marks only PREVIEW deployments
  // `noindex`. Next anchors the pattern and matches it against the hostname
  // without its port.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:.+\\.vercel\\.app|localhost)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  // Product pages that were retired, and the old HRMS slug.
  async redirects() {
    return [
      { source: "/products/leadmighty-hrms", destination: "/products/hrms", permanent: true },
      { source: "/products/fall-in", destination: "/", permanent: true },
      { source: "/products/menumatch", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
