import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    authInterrupts: true,
    typedEnv: true,
  },
  images: {
    remotePatterns: [
      {
        hostname: "images.unsplash.com",
        protocol: "https",
      },
    ],
  },
  async redirects() {
    return [
      {
        destination: "/dashboard/overview",
        permanent: false,
        source: "/dashboard",
      },
    ];
  },
  // cacheComponents: true,
  typedRoutes: true,
};

export default nextConfig;
