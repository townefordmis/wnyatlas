import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingIncludes: {
    "/api/search": ["./src/data/generated/archive-index.json"],
    "/search": ["./src/data/generated/archive-index.json"],
    "/places": ["./src/data/generated/archive-index.json"],
    "/groups": ["./src/data/generated/archive-index.json"],
    "/groups/*": ["./src/data/generated/archive-index.json"],
  },
};

export default nextConfig;
