import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Placeholder company details render on previews and local builds only.
  env: { SHOW_SAMPLES: process.env.VERCEL_ENV === 'production' ? '' : '1' },
  outputFileTracingRoot: __dirname,
  // Preserve existing image domains if needed
  images: {
    unoptimized: true,
  },
  // Transpile MUI packages for App Router compatibility
  transpilePackages: ['@mui/material', '@mui/system'],
  experimental: {
    optimizeCss: false, // Stops CSS from being inlined into one minified line
  },
  compress: false, // Stops gzip collapsing everything into one unreadable line
};

export default nextConfig;
