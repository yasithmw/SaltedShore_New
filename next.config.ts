import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root: a stray package-lock.json in the home folder
  // otherwise confuses Next's auto-detection.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
