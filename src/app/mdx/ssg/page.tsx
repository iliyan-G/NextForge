import type { Metadata } from 'next';
import RenderDemo from '@/content/render-demo.mdx';

export const metadata: Metadata = {
  title: 'MDX + SSG',
};

// No request data is read, so the page and the MDX inside it are
// rendered once, at build time.
export default function MdxSsgPage() {
  const renderedAt = new Date().toLocaleString('en-GB', {
    timeZone: 'Europe/Sofia',
  });

  return (
    <>
      <h1 className="text-3xl font-semibold">MDX + SSG</h1>
      <RenderDemo
        mode="SSG"
        renderedAt={renderedAt}
        where="On the server, once during pnpm build"
        note="Reload the page: the time stays the same until the next build."
      />
    </>
  );
}
