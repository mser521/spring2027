import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: false,
  basePath: '/spring2027',
  assetPrefix: '/spring2027/',
  images: {
    unoptimized: true
  }
};

export default nextConfig;
