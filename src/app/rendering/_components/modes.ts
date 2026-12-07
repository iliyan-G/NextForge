export type Mode = {
  name: string;
  title: string;
  href: string;
  // live: a working example in the project; docs: description and steps only
  kind: 'live' | 'docs';
  summary: string;
  api: string;
  goodFor: string;
  where: string;
  when: string;
  fresh: string;
  build: string;
  server: string;
};

export const modes: Mode[] = [
  {
    name: 'CSR',
    title: 'Client-Side Rendering',
    href: '/rendering/csr',
    kind: 'live',
    summary:
      'The server sends only a fallback. The content is rendered in the browser after JavaScript loads.',
    api: '`use client` + `use(browser())` in `<Suspense>`',
    goodFor: 'localStorage, screen size, editors, dashboards behind login',
    where: 'Browser',
    when: 'After JS loads',
    fresh: 'On every visit',
    build: '○',
    server: 'No',
  },
  {
    name: 'SSR',
    title: 'Server-Side Rendering',
    href: '/rendering/ssr',
    kind: 'live',
    summary:
      'The entire HTML is generated on the server on every request. The browser receives ready-made content.',
    api: '`headers()`, `cookies()`, `searchParams`, `connection()`',
    goodFor: 'profiles, carts, personalization, always-fresh data',
    where: 'Server',
    when: 'On every request',
    fresh: 'Always fresh',
    build: 'ƒ',
    server: 'Yes',
  },
  {
    name: 'SSG',
    title: 'Static Site Generation',
    href: '/rendering/ssg',
    kind: 'live',
    summary:
      'Pages are generated once, at build time, and served as ready-made HTML files.',
    api: 'default; `generateStaticParams` for `[slug]`',
    goodFor: 'blogs, documentation, landing pages',
    where: 'Server',
    when: 'Once, at build time',
    fresh: 'Until the next build',
    build: '○ / ●',
    server: 'No',
  },
  {
    name: 'ISR',
    title: 'Incremental Static Regeneration',
    href: '/rendering/isr',
    kind: 'live',
    summary:
      'SSG that updates itself in the background – every N seconds or on demand, without a new build.',
    api: '`export const revalidate = 30`, `revalidatePath()`',
    goodFor: 'CMS-backed blogs, products, news',
    where: 'Server',
    when: 'At build time + in the background',
    fresh: 'Every N seconds',
    build: '○ + Revalidate',
    server: 'Yes',
  },
  {
    name: 'PPR',
    title: 'Partial Prerendering',
    href: '/rendering/ppr',
    kind: 'docs',
    summary:
      'A static shell from the build arrives immediately, while the dynamic parts in `<Suspense>` are added to the same response.',
    api: '`cacheComponents: true`, `use cache`, `<Suspense>`',
    goodFor: 'products with stock levels, articles with comments',
    where: 'Server',
    when: 'Shell at build time, parts on request',
    fresh: 'Dynamic parts – always',
    build: '◐',
    server: 'Yes',
  },
  {
    name: 'Static Export',
    title: 'output: "export"',
    href: '/rendering/static-export',
    kind: 'docs',
    summary:
      'The build creates an `out` folder with HTML, CSS and JS. The site runs on any static host, without Node.js.',
    api: "`output: 'export'` in `next.config.ts`",
    goodFor: 'documentation, portfolios, SPAs with an external API',
    where: 'Server (build time only)',
    when: 'Once, at build time',
    fresh: 'Until the next build',
    build: '`out` folder',
    server: 'No',
  },
];

export const buildSymbols = [
  { symbol: '○', meaning: 'Static – HTML generated at build time' },
  {
    symbol: '●',
    meaning: 'SSG – HTML for every path from `generateStaticParams`',
  },
  { symbol: 'ƒ', meaning: 'Dynamic – rendered on every request' },
  {
    symbol: '◐',
    meaning: 'Partial Prerender – static shell + dynamic parts',
  },
];

export const choices = [
  { question: 'Does the data exist only in the browser?', answer: 'CSR' },
  {
    question: 'Does the content depend on the user or the request?',
    answer: 'SSR',
  },
  {
    question: 'Is it the same for everyone and rarely changes?',
    answer: 'SSG',
  },
  {
    question: 'Is it the same for everyone but changes from time to time?',
    answer: 'ISR',
  },
  { question: 'Mostly static, with a small personalized part?', answer: 'PPR' },
  {
    question: 'Does it need to run without a server?',
    answer: 'Static Export',
  },
];
