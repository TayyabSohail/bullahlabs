import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // consciousai.eu is only a doorway: it never serves the site itself. Its
      // root opens the Conscious AI page on bullahlabs.com, and any other path
      // keeps its path there, so Home and every other link behave normally.
      {
        source: '/',
        has: [{ type: 'host', value: '(www\\.)?consciousai\\.eu' }],
        destination: 'https://bullahlabs.com/conscious-ai',
        permanent: false,
      },
      {
        source: '/:path+',
        has: [{ type: 'host', value: '(www\\.)?consciousai\\.eu' }],
        destination: 'https://bullahlabs.com/:path+',
        permanent: false,
      },
      // The old per-service pages collapsed into one services page.
      // Everything except the share card, which lives at /services/opengraph-image.
      {
        source: '/services/:slug((?!opengraph-image).*)',
        destination: '/services',
        permanent: false,
      },
      // Careers was retired.
      { source: '/careers', destination: '/about', permanent: false },
    ];
  },
  // PostHog EU cloud, proxied through our own domain so ad blockers drop
  // fewer events. The legal pages promise EU processing: keep these on eu.
  async rewrites() {
    return [
      {
        source: '/ingest/static/:path*',
        destination: 'https://eu-assets.i.posthog.com/static/:path*',
      },
      {
        source: '/ingest/:path*',
        destination: 'https://eu.i.posthog.com/:path*',
      },
    ];
  },
  // PostHog API paths end in a slash; don't let Next redirect them away.
  skipTrailingSlashRedirect: true,
  // The share cards (opengraph-image routes) read their fonts, the brand
  // mark and the case-study covers from disk at render time. Keep those
  // files in the traced serverless output on Vercel.
  outputFileTracingIncludes: {
    '/**/opengraph-image': [
      './src/lib/og/**/*',
      './public/brand/logo-mark.svg',
    ],
  },
};

export default nextConfig;
