import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  reactCompiler: true,
};

export default nextConfig;
