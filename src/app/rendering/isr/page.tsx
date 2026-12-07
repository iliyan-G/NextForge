import type { Metadata } from 'next';
import { regenerate } from './actions';

export const metadata: Metadata = {
  title: 'ISR - Incremental Static Regeneration',
};

// The page is generated at build time like SSG,
// but is regenerated on the server at most once every 30 seconds. In production, every hour (3600) is the most suitable
export const revalidate = 30;

export default async function IsrPage() {
  const generatedAt = new Date().toLocaleTimeString('bg-BG', {
    timeZone: 'Europe/Sofia',
  });

  return (
    <article className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold">
        ISR – Incremental Static Regeneration
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        The page is static like with SSG, but Next regenerates it in the
        background, without a new build. This happens in two ways:
        automatically, once 30 seconds have passed, or immediately, with the
        button below.
      </p>

      <p className="rounded border p-4 text-sm">
        <span className="font-medium">Generated at:</span> {generatedAt}
      </p>

      <form action={regenerate}>
        <button
          type="submit"
          className="rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black"
        >
          Regenerate now
        </button>
      </form>
    </article>
  );
}
