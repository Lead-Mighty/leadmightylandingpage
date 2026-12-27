import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Each language has its own root layout (app/(en), app/hk), so a URL
  // that matches neither gets app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // AVIF is smaller than WebP; a browser that can't read it gets WebP.
  images: { formats: ["image/avif", "image/webp"] },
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
      // The Hong Kong site's first address, for a day in December 2026.
      { source: "/zh-hant", destination: "/hk", permanent: true },
      { source: "/zh-hant/:path*", destination: "/hk/:path*", permanent: true },
      { source: "/products/leadmighty-hrms", destination: "/products/hrms", permanent: true },
      { source: "/products/fall-in", destination: "/", permanent: true },
      { source: "/products/menumatch", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
