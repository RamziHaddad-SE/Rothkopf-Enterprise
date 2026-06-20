/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Keep TypeScript checks on during builds; skip ESLint so a lint warning
  // never blocks a production build of this demo.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
