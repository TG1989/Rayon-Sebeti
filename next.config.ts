import type { NextConfig } from "next";

// PREVIEW_EXPORT=1 olduqda sayt tək statik qovluğa (out/) yığılır:
// bunu önizləmə linki üçün istifadə edirik.
const isPreviewExport = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  cacheComponents: !isPreviewExport,
  partialPrefetching: !isPreviewExport,
  ...(isPreviewExport ? { output: "export", images: { unoptimized: true } } : {}),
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
