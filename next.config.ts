import type { NextConfig } from "next";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const imageHostname = apiUrl ? new URL(apiUrl).hostname : "";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: imageHostname
      ? [{ protocol: "https", hostname: imageHostname }]
      : [],
  },
};

export default nextConfig;