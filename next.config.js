/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/agrosat-alert',
  images: { unoptimized: true },
  trailingSlash: true,
}

module.exports = nextConfig
