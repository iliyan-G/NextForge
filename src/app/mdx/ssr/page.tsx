import type { Metadata } from 'next';
import { headers } from 'next/headers';
import RenderDemo from '@/content/render-demo.mdx';

export const metadata: Metadata = {
  title: 'MDX + SSR',
};

// headers() reads the request, so the page and the MDX inside it are
// rendered on the server on every request.
export default async function MdxSsrPage() {
  const requestHeaders = await headers();
  const language = requestHeaders.get('accept-language')?.split(',')[0];
  const renderedAt = new Date().toLocaleString('en-GB', {
    timeZone: 'Europe/Sofia',
  });

  return (
    <>
      <h1 className="text-3xl font-semibold">MDX + SSR</h1>
      <RenderDemo
        mode="SSR"
        renderedAt={renderedAt}
        where="On the server, on every request"
        note={`Reload the page: the time changes. Request language: ${language ?? 'unknown'}.`}
      />
    </>
  );
}
