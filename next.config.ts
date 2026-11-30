import type { NextConfig } from "next";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Backend uploads images to Cloudinary. Add other hosts here if needed.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  async rewrites() {
    if (!apiBaseUrl) return [];
    // The admin panel talks to the backend through this same-origin path,
    // so login cookies stay first-party (works on Safari and all browsers).
    return [{ source: "/admin-api/:path*", destination: `${apiBaseUrl}/:path*` }];
  },
};

export default nextConfig;
