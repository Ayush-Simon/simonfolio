import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  trailingSlash: true,
  poweredByHeader: false,
  turbopack: { root: __dirname },
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
