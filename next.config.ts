import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/henry-fortune-cookie',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
