import type { NextConfig } from "next";

// Export estático: `npm run build` genera `out/`, que se sube a cualquier hosting
// (Vercel, Netlify, Cloudflare Pages, S3 o el servidor de un partner).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
