import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // MDX: lets .md and .mdx files act as pages (page.mdx), next to .ts and .tsx
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],

  // React Compiler: auto-memoizes components, no manual useMemo / useCallback needed
  reactCompiler: true,

  // Strict Mode: in dev, renders components and runs effects twice to surface hidden bugs
  reactStrictMode: true,

  /* Partial Prerendering (PPR): enable only if the project requires it */

  // Cache Components: enables "use cache" and PPR (static shell + dynamic parts streamed via <Suspense>)
  // cacheComponents: true,

  // Partial route prefetching
  // partialPrefetching: true,

  /*
   - Static Export: enable only if the site is hosted as plain files, without a Node.js server
   - Every page is rendered once at `next build` and saved as HTML/CSS/JS in the `out/` folder
   - Dynamic routes ([slug]) must return all their params from generateStaticParams()
   - Not supported: Server Actions, cookies()/headers(), proxy (middleware), rewrites/redirects, ISR, PPR
   */

  // Static Export: `next build` writes the whole site as static files instead of running a server
  // output: 'export',

  // Emits /about/index.html instead of /about.html, which most static hosts serve without extra config
  // trailingSlash: true,

  // Serves images as-is, because the default next/image optimizer needs a server
  // images: { unoptimized: true },
};

// MDX: compiles .mdx files into React components at build time
const withMDX = createMDX({});

export default withMDX(nextConfig);
