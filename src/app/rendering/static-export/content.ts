export type ModeSupport = {
  mode: string;
  status: 'yes' | 'no' | 'partial';
  note: string;
};

export type Step = {
  title: string;
  description: string;
  file?: string;
  code?: string;
};

export const support: ModeSupport[] = [
  {
    mode: 'CSR',
    status: 'yes',
    note: 'The HTML contains the fallback, and the browser renders the rest.',
  },
  {
    mode: 'SSG',
    status: 'yes',
    note: 'This is the essence of Static Export. Each article from `generateStaticParams` becomes a separate HTML file.',
  },
  {
    mode: 'ISR',
    status: 'partial',
    note: '`revalidate` does not cause an error, but it is ignored: without a server, nothing can regenerate the page. The Server Action button stops the build.',
  },
  {
    mode: 'SSR',
    status: 'no',
    note: '`headers()` and `cookies()` stop the build, because there is no request to read them from.',
  },
  {
    mode: 'PPR',
    status: 'no',
    note: '`cacheComponents` is not yet supported together with `output: export`.',
  },
];

export const steps: Step[] = [
  {
    title: 'Create a separate branch',
    description:
      'Static Export disables SSR, Server Actions and PPR for the whole project. To avoid breaking the other examples, try it on a separate git branch. First commit your current work, then create the branch.',
    code: `git add -A
git commit -m "Add rendering examples"
git switch -c try/static-export`,
  },
  {
    title: 'Enable Static Export',
    description:
      'Add `output: export`. `cacheComponents` and `partialPrefetching` must be disabled. `trailingSlash` is optional: it creates `csr/index.html` instead of `csr.html`, which some hosts handle more easily.',
    file: 'next.config.ts',
    code: `const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: true,
  output: 'export',
  // trailingSlash: true,
};`,
  },
  {
    title: 'Remove the Server Action from ISR',
    description:
      'Without this step the build stops with `Server Actions are not supported with static export`. Delete `actions.ts`, and in `page.tsx` remove the `regenerate` import and the whole `<form>`. Also remove `export const revalidate = 30`. It does not cause an error, but it is ignored and will only mislead you.',
    file: 'src/app/rendering/isr/page.tsx',
    code: `rm src/app/rendering/isr/actions.ts

# in page.tsx remove:
import { regenerate } from './actions';
export const revalidate = 30;
<form action={regenerate}>...</form>`,
  },
  {
    title: 'Remove the SSR page',
    description:
      'Without this step the build stops with an error that `/rendering/ssr` used `headers()`. Delete the folder and remove the links to it from `layout.tsx` and `page.tsx` in `src/app/rendering`, otherwise they will lead to a 404.',
    code: `rm -rf src/app/rendering/ssr

# in src/app/rendering/layout.tsx remove:
{ href: '/rendering/ssr', label: 'SSR' },

# in src/app/rendering/page.tsx change the SSR href to null:
{ name: 'SSR', title: 'Server-Side Rendering', href: null },`,
  },
  {
    title: 'Run the build',
    description:
      'Next generates all pages and writes them to the `out` folder. It is already in `.gitignore`. In the build output all pages are `○` or `●`: there is not a single `ƒ`.',
    code: `pnpm build

out/
├── index.html
├── 404.html
├── rendering.html
├── rendering/
│   ├── csr.html
│   ├── isr.html
│   ├── ppr.html
│   ├── ssg.html
│   └── ssg/
│       ├── what-is-ssg.html
│       ├── when-to-use-ssg.html
│       └── ssg-vs-ssr.html
└── _next/            ← JavaScript and CSS`,
  },
  {
    title: 'Open the site locally',
    description:
      '`pnpm start` no longer works: Next stops with an error, because there is no server to start. The `out` folder is served by a plain static server. Next recommends `serve`. It opens `csr.html` automatically when you request `/rendering/csr`.',
    code: `npx serve@latest out

# http://localhost:3000/rendering`,
  },
  {
    title: 'Upload to a host',
    description:
      'Upload the contents of `out` to any static host: GitHub Pages, Cloudflare Pages, Netlify, S3 or plain Nginx. With Nginx you have to tell it that `/rendering/csr` is the file `rendering/csr.html`. Otherwise paths without `.html` return 404.',
    file: 'nginx.conf',
    code: `server {
  listen 80;
  root /var/www/out;

  location / {
    try_files $uri $uri.html $uri/ =404;
  }

  error_page 404 /404.html;
}`,
  },
  {
    title: 'Return to the main branch',
    description:
      'When you are done, switch back to the main branch. There all modes work as before. You can delete the trial branch.',
    code: `git switch -
git branch -D try/static-export`,
  },
];
