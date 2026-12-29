import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // This app lives inside the original portfolio folder, so pin the root here.
  // Without it Next.js would pick the parent folder's lockfile as the root.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
