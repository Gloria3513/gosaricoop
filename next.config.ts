import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 4월 판의 옛 주소를 새 쪽으로 넘긴다
  async redirects() {
    return [
      { source: "/about/history", destination: "/about#history", permanent: true },
      { source: "/about/philosophy", destination: "/about", permanent: true },
      { source: "/programs/:path*", destination: "/business", permanent: true },
      { source: "/materials", destination: "/business#materials", permanent: true },
      { source: "/research", destination: "/business", permanent: true },
      { source: "/community/gallery", destination: "/archive", permanent: true },
      { source: "/community/:path*", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
