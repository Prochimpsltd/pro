/** @type {import('next').NextConfig} */
const nextConfig = {
  // Inter is loaded via a <link> in the browser; skip build-time font inlining.
  optimizeFonts: false,
  images: {
    // Unoptimized keeps remote Shopify images rendering reliably everywhere.
    // On Vercel you can flip this to false to enable Next.js image optimization.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "cdn.shopify.com" },
    ],
  },
};

export default nextConfig;
