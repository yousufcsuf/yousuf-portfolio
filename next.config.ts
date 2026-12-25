import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hides the round Next.js badge while developing. Visitors never see it.
  devIndicators: false,
  // The site is one page now, so old links go to the matching section.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/experience", destination: "/#career", permanent: false },
      { source: "/blogs", destination: "/", permanent: false },
      { source: "/notes", destination: "/", permanent: false },
      { source: "/play", destination: "/", permanent: false },
    ];
  },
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
};

export default nextConfig;
