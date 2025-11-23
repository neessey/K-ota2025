/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/backend/:path*',
        destination: 'http://localhost/kota2025-backend/:path*',
      },
    ]
  },
}

module.exports = nextConfig