/** @type {import('next').NextConfig} */
const apiBackendUrl = process.env.API_BACKEND_URL?.replace(/\/+$/, '');

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async rewrites() {
    if (!apiBackendUrl) return [];

    return [
      {
        source: '/api/:path*',
        destination: `${apiBackendUrl}/api/:path*`,
      },
      {
        source: '/webhook/:path*',
        destination: `${apiBackendUrl}/webhook/:path*`,
      },
    ];
  },
  async redirects() {
    return [
      // Old site pages → new equivalent pages (301 = permanent)
      { source: '/about',                    destination: '/services',     permanent: true },
      { source: '/products',                 destination: '/services',     permanent: true },
      { source: '/services/cybersecurity',   destination: '/services',     permanent: true },
      { source: '/services/managed-it',      destination: '/services',     permanent: true },
      { source: '/services/it-consultancy',  destination: '/services',     permanent: true },
      { source: '/services/cloud',           destination: '/services',     permanent: true },
    ];
  },
};

module.exports = nextConfig;
