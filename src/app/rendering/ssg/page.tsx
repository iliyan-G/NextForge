import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticles } from './data';

export const metadata: Metadata = {
  title: 'SSG - Static Site Generation',
};

export default async function SsgPage() {
  const articles = await getArticles();
  // This value is computed once – during pnpm build.
  const builtAt = new Date().toLocaleString('bg-BG', {
    timeZone: 'Europe/Sofia',
  });

  return (
    <article className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold">SSG – Static Site Generation</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Pages are generated once, at build time, and then served as ready-made
        HTML files. Reload the page – the time will not change until you run a
        new build.
      </p>

      <p className="rounded border p-4 text-sm">
        <span className="font-medium">Generated at build time:</span> {builtAt}
      </p>

      <ul className="flex flex-col gap-3">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/rendering/ssg/${article.slug}`}
              className="font-medium underline"
            >
              {article.title}
            </Link>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {article.summary}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}
