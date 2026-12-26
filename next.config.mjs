import { networkInterfaces } from "node:os";

// Lets a phone on the same Wi-Fi use the dev server. Only read by `next dev`.
const ownAddresses = Object.values(networkInterfaces())
  .flat()
  .filter(({ family, internal }) => family === "IPv4" && !internal)
  .map(({ address }) => address);

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ownAddresses,
  cacheComponents: true,
  partialPrefetching: true,
  // English has no prefix in its addresses, Indonesian lives under /id. Both are rendered by app/[lang].
  redirects: async () => [
    { source: "/en", destination: "/", permanent: true },
    { source: "/en/:path*", destination: "/:path*", permanent: true },
  ],
  rewrites: async () => ({
    afterFiles: [
      { source: "/", destination: "/en" },
      { source: "/:path((?!(?:en|id)(?:/|$)).*)", destination: "/en/:path" },
    ],
  }),
  images: { formats: ["image/avif", "image/webp"] },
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
