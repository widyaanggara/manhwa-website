import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.komiku.id',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'komiku.id',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.komiku.id',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.komiku.id',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i0.wp.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i1.wp.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i2.wp.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'thumbnail.komiku.org',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'komiku.org',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
