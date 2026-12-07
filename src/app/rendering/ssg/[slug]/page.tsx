import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticle, getArticles } from '../data';

// Tells Next which paths to generate at build time:
// /rendering/ssg/what-is-ssg, /rendering/ssg/when-to-use-ssg, ...
export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

// A path that is not in the list above returns 404,
// instead of being rendered on request.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<'/rendering/ssg/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  return { title: article?.title };
}

export default async function ArticlePage({
  params,
}: PageProps<'/rendering/ssg/[slug]'>) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const builtAt = new Date().toLocaleString('bg-BG', {
    timeZone: 'Europe/Sofia',
  });

  return (
    <article className="flex flex-col gap-6">
      <Link href="/rendering/ssg" className="text-sm underline">
        ← All articles
      </Link>
      <h1 className="text-3xl font-semibold">{article.title}</h1>
      <p>{article.summary}</p>
      <p className="text-sm text-zinc-500">
        Generated at build time: {builtAt}
      </p>
    </article>
  );
}
