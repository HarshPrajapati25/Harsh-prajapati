/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    serverActions: { enabled: true },
    optimizeCss: true,
  },
  // Handle external packages
  transpilePackages: [],
  // Fix for the lockfile warning
  outputFileTracingRoot: __dirname,
  // Webpack configuration
  webpack: (config, { isServer }) => {
    // Fixes npm packages that depend on `fs` module
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    return config;
  },
  // Configure styled-components
  compiler: {
    styledComponents: true,
  },
};

module.exports = nextConfig;
