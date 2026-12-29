import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // This app now lives inside the new portfolio, so pin its root to this folder.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
