import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.1.66",
    "100.121.222.37",
    "raspberrypi",
    "raspberrypi.tail48ed74.ts.net",
  ],
};

export default nextConfig;
