import type { NextConfig } from 'next';

// Static export so the site also runs on GitHub Pages.
// In CI, NEXT_PUBLIC_BASE_PATH is "/<repo>" so links and assets resolve under the Pages URL.
const config: NextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
