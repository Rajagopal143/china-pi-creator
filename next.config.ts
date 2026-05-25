import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dn9ubxf6abll.cloudfront.net",
      },
    ],
  },
};

export default nextConfig;
