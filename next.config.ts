import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components stays off on purpose: the only page is rendered per
  // request, so the launch date can change through env without a rebuild.
  output: "standalone",
  outputFileTracingIncludes: { "/*": ["./drizzle/**/*"] },
  reactCompiler: true,
  poweredByHeader: false,
  // The dev server prints Server Action arguments, and those include the
  // typed phone number. Phone numbers are never logged.
  logging: { serverFunctions: false },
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
