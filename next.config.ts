// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  images: {
    formats: ["image/avif", "image/webp"],
    // Phase 2: uncomment when serving media from Supabase Storage
    // remotePatterns: [
    //   {
    //     protocol: "https",
    //     hostname: "<your-project-ref>.supabase.co",
    //     pathname: "/storage/v1/object/public/**",
    //   },
    // ],
  },

  async redirects() {
    return [
      // Core legacy WordPress pages
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/about-us/:path*", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/donations", destination: "/donate", permanent: true },
      { source: "/donate-now", destination: "/donate", permanent: true },

      // Legacy program & project URLs
      {
        source: "/projects-and-programs",
        destination: "/programs",
        permanent: true,
      },
      {
        source: "/programs-and-projects",
        destination: "/programs",
        permanent: true,
      },
      { source: "/projects", destination: "/programs", permanent: true },
      {
        source: "/wheelchair-donation",
        destination: "/programs/wheelchair-donation-project",
        permanent: true,
      },
      {
        source: "/wheel-chair-donation",
        destination: "/programs/wheelchair-donation-project",
        permanent: true,
      },
      { source: "/our-impact", destination: "/impact", permanent: true },

      // Legacy WordPress blog/archive/feed endpoints
      { source: "/blog", destination: "/news", permanent: true },
      { source: "/blog/:path*", destination: "/news", permanent: true },
      { source: "/category/:path*", destination: "/news", permanent: true },
      { source: "/tag/:path*", destination: "/news", permanent: true },
      { source: "/author/:path*", destination: "/about", permanent: true },
      { source: "/feed", destination: "/news", permanent: true },
      { source: "/feed/:path*", destination: "/news", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;