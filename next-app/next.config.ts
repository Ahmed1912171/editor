import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Force dynamic rendering - no static export
  output: undefined, // Not 'export', ensures dynamic rendering
  // Enable subdomain routing
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
