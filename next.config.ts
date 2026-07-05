import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export → GitHub Pages. Data is fetched at build time; the daily
  // Actions workflow rebuilds it (see .github/workflows/deploy.yml).
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
