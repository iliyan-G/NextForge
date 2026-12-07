export type Article = {
  slug: string;
  title: string;
  summary: string;
};

// In a real project this comes from a CMS, a database or MDX files.
const articles: Article[] = [
  {
    slug: 'what-is-ssg',
    title: 'What is SSG',
    summary: 'Pages are generated once, at build time.',
  },
  {
    slug: 'when-to-use-ssg',
    title: 'When to use SSG',
    summary: 'When the content is the same for everyone and rarely changes.',
  },
  {
    slug: 'ssg-vs-ssr',
    title: 'SSG vs SSR',
    summary: 'SSG renders once, SSR renders on every request.',
  },
];

export async function getArticles(): Promise<Article[]> {
  return articles;
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  return articles.find((article) => article.slug === slug);
}
