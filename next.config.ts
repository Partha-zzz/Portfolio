import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // version-1/ has its own lockfile, so say explicitly which folder is the app root.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
