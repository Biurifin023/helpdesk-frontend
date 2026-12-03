import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components / Instant Navigations quebram o build de rotas
  // dinâmicas client-only ([id]) no Vercel — mantemos o App Router padrão.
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
