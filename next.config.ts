import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  compiler: {
    styledComponents: true,
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'kveks-backend.pushkeen.ru' }]
  },
  reactStrictMode: true,
};

export default nextConfig;
