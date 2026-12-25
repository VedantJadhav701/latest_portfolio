import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/writing/a-phone-llm-engine-with-a-tenth-of-the-memory', destination: '/writing/tikaurt', permanent: true },
      { source: '/projects', destination: '/#work', permanent: true },
      { source: '/research', destination: '/#research', permanent: true },
      { source: '/experience', destination: '/#experience', permanent: true },
      { source: '/achievements', destination: '/#awards', permanent: true },
      { source: '/gallery', destination: '/#awards', permanent: true },
      { source: '/vedant_jadhav_resume_latest.pdf', destination: '/', permanent: false },
      { source: '/vedantjadhav_resume.pdf', destination: '/', permanent: false },
    ];
  },
};

export default nextConfig;
