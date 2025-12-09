/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['i.ytimg.com', 'external-preview.redd.it', 'i.pinimg.com'],
  },
}

module.exports = nextConfig