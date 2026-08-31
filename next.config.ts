import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static personal site: no server, no API routes, no database.
  // `next build` emits plain HTML/CSS/JS into `out/`.
  output: "export",
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
