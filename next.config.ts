import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.0.125",
    "192.168.0.*",
    "MacBook-Air.local",
    "*.local",
  ],
};

export default nextConfig;


