// Static export so the site runs on GitHub Pages.
// In CI, NEXT_PUBLIC_BASE_PATH is set to "/<repo>" so links and assets resolve under the Pages URL.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};
