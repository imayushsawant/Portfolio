/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next.js 14's SWC minifier cannot parse the PDF.js module worker.
  swcMinify: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
        pathname: '/gh/devicons/**',
      },
    ],
  },
}

module.exports = nextConfig
