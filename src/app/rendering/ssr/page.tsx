import type { Metadata } from 'next';
import { headers } from 'next/headers';

export const metadata: Metadata = {
  title: 'SSR - Server-Side Rendering',
};

export default async function SsrPage() {
  // headers() reads the request. This makes Next render the page
  // on the server on every request, instead of once at build time.
  const requestHeaders = await headers();
  const userAgent = requestHeaders.get('user-agent') ?? 'unknown';
  const language = requestHeaders.get('accept-language')?.split(',')[0];
  const renderedAt = new Date().toLocaleTimeString('bg-BG', {
    timeZone: 'Europe/Sofia',
  });

  return (
    <article className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold">SSR – Server-Side Rendering</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        The entire HTML is generated on the server on every request. The browser
        receives ready-made content. Reload the page and the time will change.
      </p>

      <div className="rounded border p-4">
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="font-medium">Rendered on the server at</dt>
          <dd>{renderedAt}</dd>
          <dt className="font-medium">Request language</dt>
          <dd>{language ?? 'unknown'}</dd>
          <dt className="font-medium">User-Agent</dt>
          <dd className="break-all">{userAgent}</dd>
        </dl>
      </div>
    </article>
  );
}
