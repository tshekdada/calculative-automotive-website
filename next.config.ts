import type { NextConfig } from 'next'

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), geolocation=(), microphone=()',
  },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' },
    ],
  },
  async redirects() {
    return [
      {
        source: '/used-trucks-for-sale/:path*',
        destination: '/vehicles-for-sale/:path*',
        permanent: true,
      },
      {
        source: '/sell-your-truck/:path*',
        destination: '/sell-your-vehicle/:path*',
        permanent: true,
      },
    ]
  },
  turbopack: {
    root: process.cwd(),
  },
  typedRoutes: true,
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }]
  },
}

export default nextConfig
