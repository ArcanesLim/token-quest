import type { NextConfig } from "next";

// Export statique : `next build` produit le dossier `out/` (HTML, CSS, JS), sans serveur.
// cacheComponents et partialPrefetching ne sont pas compatibles avec `output: "export"`.
const nextConfig: NextConfig = {
  output: "export",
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
