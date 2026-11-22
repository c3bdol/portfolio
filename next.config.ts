import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 * - basePath comes from NEXT_PUBLIC_BASE_PATH (set in CI to /<repo-name> for project pages).
 * - trailingSlash keeps exported URLs directory-style so GitHub Pages resolves them.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
