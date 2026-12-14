import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "maisonhenrybe.fr", pathname: "/storage/**" }],
  },
};

export default nextConfig;
