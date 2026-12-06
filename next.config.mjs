/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export", // fully static site -> GitHub Pages / any static host
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true }, // images are pre-optimised (WebP, 2 sizes) in /public/images
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
