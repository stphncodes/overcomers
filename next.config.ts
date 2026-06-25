import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Serve modern formats for low-bandwidth networks.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // YouTube sermon thumbnails (when youtubeId is set on a sermon).
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
    ],
  },
};

export default nextConfig;
