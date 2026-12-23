import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/projects', destination: '/#work', permanent: true },
      { source: '/research', destination: '/#research', permanent: true },
      { source: '/experience', destination: '/#experience', permanent: true },
      { source: '/achievements', destination: '/#awards', permanent: true },
      { source: '/gallery', destination: '/#awards', permanent: true },
      { source: '/vedant_jadhav_resume_latest.pdf', destination: '/vedantjadhav_resume.pdf', permanent: true },
    ];
  },
};

export default nextConfig;
