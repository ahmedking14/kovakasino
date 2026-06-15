import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "blackstone-hk1.ppgames.net" },
      { protocol: "https", hostname: "www.casinos.com" },
      { protocol: "https", hostname: "objects.kaxmedia.com" },
      { protocol: "https", hostname: "0xplayslots.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
