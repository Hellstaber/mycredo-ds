import type { NextConfig } from 'next';

// Static export: `npm run build` writes the site to out/, served locally with `npm start`.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
