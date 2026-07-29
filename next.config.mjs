/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['knex'],
  allowedDevOrigins: ['*'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'poriyadev2013.s3.ir-thr-at1.arvanstorage.ir',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
