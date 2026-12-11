import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [25, 50, 75, 90, 100],
    formats: ["image/avif", "image/webp"],
  },
  // One site for Google: send the vercel.app copy to the real domain.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "pearl-interiors.vercel.app" }],
        destination: "https://www.thepearlinteriors.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
