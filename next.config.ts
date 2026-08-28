import type { NextConfig } from 'next'

const ONE_MONTH_SECONDS = 60 * 60 * 24 * 30

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Other lockfiles on this machine make Next mis-detect the workspace root.
  outputFileTracingRoot: __dirname,
  images: {
    // AVIF first: typically 20-30% smaller than WebP, and every browser that
    // matters supports it. WebP is the fallback.
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: ONE_MONTH_SECONDS,
  },
}

export default nextConfig
