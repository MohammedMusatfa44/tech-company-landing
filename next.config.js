/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // Enable static export for cPanel
  images: {
    unoptimized: true, // Required for static export
    domains: ['images.unsplash.com', 'ui-avatars.com'],
  },
  trailingSlash: true, // Adds trailing slashes for better cPanel compatibility
}

module.exports = nextConfig

