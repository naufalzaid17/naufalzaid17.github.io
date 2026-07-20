import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages (naufalzaid17.github.io)
  output: "export",
  // GitHub Pages has no image optimization server, so serve images as-is.
  images: {
    unoptimized: true,
  },
  // Emit URLs with a trailing slash so static hosting resolves routes cleanly.
  trailingSlash: true,
};

export default nextConfig;
