import type { Metadata } from 'next';
import { Suspense } from 'react';
import BrowserInfo from './browser-info';

export const metadata: Metadata = {
  title: 'CSR - Client-Side Rendering',
};

export default function CsrPage() {
  return (
    <article className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold">CSR – Client-Side Rendering</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        The server sends only the page shell and the Suspense fallback. The
        content in the box below is rendered in the browser, once JavaScript has
        loaded.
      </p>

      <Suspense
        fallback={
          <p className="rounded border border-dashed p-4 text-zinc-500">
            Loading in the browser…
          </p>
        }
      >
        <BrowserInfo />
      </Suspense>
    </article>
  );
}
