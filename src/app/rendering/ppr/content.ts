export type Change = {
  before: string;
  after: string;
};

export type Step = {
  title: string;
  description: string;
  file?: string;
  code?: string;
};

export const changes: Change[] = [
  {
    before: 'Pages are static by default',
    after:
      'Pages are dynamic by default. Only what you cache with `use cache` is static',
  },
  {
    before: '`export const revalidate = 30`',
    after: '`use cache` + `cacheLife(...)`',
  },
  {
    before: '`export const dynamicParams = false`',
    after: 'Does not exist. An unknown path is handled with `notFound()`',
  },
  {
    before: '`new Date()` in a Server Component is allowed',
    after: 'Build error, unless it is inside `use cache` or `<Suspense>`',
  },
  {
    before: '`headers()` and `cookies()` anywhere',
    after: 'Only inside `<Suspense>`',
  },
  {
    before: 'An SSR page is fully dynamic (`ƒ`)',
    after: 'The SSR part is in `<Suspense>`, the rest is a static shell (`◐`)',
  },
  {
    before: 'An unknown path returns status 404',
    after:
      'Returns 200, because the shell starts streaming immediately. Next adds `noindex` so it is not indexed',
  },
];

export const steps: Step[] = [
  {
    title: 'Enable Cache Components',
    description:
      'Next 16 has no separate PPR setting: `cacheComponents` enables it. `partialPrefetching` must be set explicitly, otherwise the build prints a warning. If you run `pnpm build` now, you will get errors for `revalidate`, `dynamicParams` and `new Date()`. The next steps fix them one by one.',
    file: 'next.config.ts',
    code: `const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: true,
  cacheComponents: true,
  partialPrefetching: true,
};`,
  },
  {
    title: 'ISR: replace revalidate with use cache',
    description:
      'Remove `export const revalidate = 30`. Instead, `use cache` caches the page and `cacheLife` sets how long the cache lives. `revalidate` means the same as before, `stale` is how long the browser uses the page without asking the server, and `expire` is when the cache expires completely. `actions.ts` stays the same, because `revalidatePath` also works with `use cache`.',
    file: 'src/app/rendering/isr/page.tsx',
    code: `import { cacheLife } from 'next/cache';

export default async function IsrPage() {
  'use cache';
  cacheLife({ stale: 30, revalidate: 30, expire: 3600 });
  // In production: cacheLife('hours')

  const generatedAt = new Date().toLocaleTimeString('bg-BG', {
  // ... the rest is unchanged`,
  },
  {
    title: 'SSG: cache the list',
    description:
      'Without `use cache` the page is now dynamic and `new Date()` throws an error. The `max` profile makes the cache practically permanent, so the page only changes with a new build.',
    file: 'src/app/rendering/ssg/page.tsx',
    code: `import { cacheLife } from 'next/cache';

export default async function SsgPage() {
  'use cache';
  cacheLife('max');

  const articles = await getArticles();
  // ... the rest is unchanged`,
  },
  {
    title: 'SSG: remove dynamicParams from the article',
    description:
      'Remove `export const dynamicParams = false`, because it does not exist with Cache Components. An unknown path now reaches `notFound()`. Add `use cache`. `slug` automatically becomes part of the cache key, so each article is cached separately.',
    file: 'src/app/rendering/ssg/[slug]/page.tsx',
    code: `import { cacheLife } from 'next/cache';

export default async function ArticlePage({
  params,
}: PageProps<'/rendering/ssg/[slug]'>) {
  'use cache';
  cacheLife('max');

  const { slug } = await params;
  // ... the rest is unchanged`,
  },
  {
    title: 'SSR: move headers() into Suspense',
    description:
      '`headers()` can no longer be called directly in the page. Move the part that reads the request into a separate component and wrap it in `<Suspense>`. The page is no longer `async`. The heading and text become a static shell, so the SSR page technically becomes PPR with a small dynamic part.',
    file: 'src/app/rendering/ssr/page.tsx',
    code: `import { Suspense } from 'react';

export default function SsrPage() {
  return (
    <article className="flex flex-col gap-6">
      {/* the heading and text stay here */}
      <Suspense fallback={<p>Rendering on the server…</p>}>
        <RequestInfo />
      </Suspense>
    </article>
  );
}

async function RequestInfo() {
  const requestHeaders = await headers();
  // ... userAgent, language, renderedAt and <dl> from the current page
}`,
  },
  {
    title: 'PPR: replace this page with a working example',
    description:
      'The heading and text have nothing dynamic, so they go into the shell. `StaticPart` has `new Date()`, but `use cache` computes it once at build time. `DynamicPart` reads `cookies()`, so it must be inside `<Suspense>`. Without it the build fails. The 2-second delay is only for the demo.',
    file: 'src/app/rendering/ppr/page.tsx',
    code: `import type { Metadata } from 'next';
import { cacheLife } from 'next/cache';
import { cookies } from 'next/headers';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'PPR – Partial Prerendering',
};

export default function PprPage() {
  return (
    <article className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold">PPR – Partial Prerendering</h1>
      <StaticPart />
      <Suspense fallback={<p>Rendering dynamic part…</p>}>
        <DynamicPart />
      </Suspense>
    </article>
  );
}

async function StaticPart() {
  'use cache';
  cacheLife('max');
  const builtAt = new Date().toLocaleTimeString('bg-BG', {
    timeZone: 'Europe/Sofia',
  });
  return <p>Static part, generated at build time: {builtAt}</p>;
}

async function DynamicPart() {
  const cookieStore = await cookies();
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const renderedAt = new Date().toLocaleTimeString('bg-BG', {
    timeZone: 'Europe/Sofia',
  });
  return (
    <p>
      Dynamic part, rendered at: {renderedAt}
      (cookies: {cookieStore.getAll().length})
    </p>
  );
}`,
  },
  {
    title: 'Run the build and check',
    description:
      'PPR is only visible in production. In the build output, `◐` means a static shell plus a dynamic part. `30d` for SSG comes from the `max` profile. Then open `/rendering/ppr`: the shell arrives immediately, and after 2 seconds the fallback is replaced by the dynamic part. On reload, the time in the static part stays the same, while the one in the dynamic part changes.',
    code: `pnpm build
pnpm start

├ ○ /rendering/csr
├ ○ /rendering/isr                           30s      1h
├ ◐ /rendering/ppr                           30d      1y
├ ○ /rendering/ssg                           30d      1y
└ ◐ /rendering/ssr

◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content`,
  },
];
