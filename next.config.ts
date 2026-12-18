import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
     remotePatterns: [new URL('https://cdn.dummyjson.com/product-images/**')],
  },
  experimental: {
    agentFeedback: true,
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
