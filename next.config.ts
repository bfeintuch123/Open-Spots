import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Include the SQLite database in the serverless function bundles
  // so Prisma can read it at runtime on Vercel
  outputFileTracingIncludes: {
    "/*": ["./prisma/dev.db"],
  },
};

export default nextConfig;
