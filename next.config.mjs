/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // Aggiungi qui domini esterni di immagini se necessario (es. CDN).
    ],
  },
  eslint: {
    // Non blocca la build in produzione per warning di lint.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
