/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Demo project: don't block dev/build on lint.
    ignoreDuringBuilds: true,
  },
  // Ensure the seeded SQLite file is bundled into serverless functions (Vercel),
  // so it can be copied to /tmp at runtime. Keys are route globs (picomatch);
  // we cover top-level, nested, and API routes so every DB-touching function
  // includes the file.
  experimental: {
    outputFileTracingIncludes: {
      "/*": ["./prisma/dev.db"],
      "/**": ["./prisma/dev.db"],
      "/api/**": ["./prisma/dev.db"],
    },
  },
};

export default nextConfig;
