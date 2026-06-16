import type { NextConfig } from "next";

const LARAVEL_URL = process.env.LARAVEL_PROXY_URL ?? "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        // Proxy /laravel/:path* → Laravel backend (avoids CORS + cookie issues)
        source: "/laravel/:path*",
        destination: `${LARAVEL_URL}/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/projects/:path*",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;