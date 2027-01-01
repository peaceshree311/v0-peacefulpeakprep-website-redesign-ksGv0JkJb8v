/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      { source: '/guides', destination: '/', permanent: true },
      { source: '/guides/:slug', destination: '/', permanent: true },
      { source: '/host', destination: '/', permanent: true },
      { source: '/base-camp', destination: 'https://peaceful-peak-prep.kit.com/', permanent: false },
      { source: '/base-camp/:day', destination: 'https://peaceful-peak-prep.kit.com/', permanent: false },
    ]
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
