import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
