import type { NextConfig } from "next";
const preview = !!process.env.STATIC_PREVIEW;
const nextConfig: NextConfig = {
  serverExternalPackages: ["better-sqlite3", "@prisma/adapter-better-sqlite3"],
  experimental: { serverActions: { bodySizeLimit: "8mb" } },
  ...(preview ? { output: "export" as const, basePath: "/telichara_mkf", trailingSlash: true, images: { unoptimized: true } } : { outputFileTracingIncludes: { "/**": ["./dev.db"] } }),
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};
export default nextConfig;
