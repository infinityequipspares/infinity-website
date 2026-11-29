import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Purane redirects
      {
        source: '/machine-sales',
        destination: '/equipment-sales',
        permanent: true,
      },
      {
        source: '/machine-sales/:path*',
        destination: '/equipment-sales/:path*',
        permanent: true,
      },
      {
        source: '/machine-rental',
        destination: '/equipment-rental',
        permanent: true,
      },
      {
        source: '/machine-rental/:path*',
        destination: '/equipment-rental/:path*',
        permanent: true,
      },

      // Soft 404 Fixes
      {
        source: '/products/category/used-spares',
        destination: '/products?category=Used+Spares',
        permanent: true,
      },
      {
        source: '/products/category/liugong-parts',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/products/category/jcb-parts',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/products/category/xcmg-parts',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/products/category/zoomlion-parts',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/products/category/sany-parts',
        destination: '/products',
        permanent: true,
      },

      // 404 Fixes
      {
        source: '/&',
        destination: '/',
        permanent: true,
      },
      {
        source: '/$',
        destination: '/',
        permanent: true,
      },
      {
        source: '/category/all-products',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/category',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/category/:path*',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/product-page/2120217-filter-high-pressure',
        destination: '/products/2120217',
        permanent: true,
      },
      {
        source: '/product-page/:path*',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/pricing-plans/:path*',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
