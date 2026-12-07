import type { Metadata } from 'next';
import RenderDemo from '@/content/render-demo.mdx';

export const metadata: Metadata = {
  title: 'MDX + ISR',
};

// The page and the MDX inside it are generated at build time and
// regenerated in the background at most once every 30 seconds.
export const revalidate = 30;

export default function MdxIsrPage() {
  const renderedAt = new Date().toLocaleString('en-GB', {
    timeZone: 'Europe/Sofia',
  });

  return (
    <>
      <h1 className="text-3xl font-semibold">MDX + ISR</h1>
      <RenderDemo
        mode="ISR"
        renderedAt={renderedAt}
        where="On the server, at build time and then every 30 seconds"
        note="Reload after 30 seconds: the first request still gets the old time and triggers a regeneration, the next one gets the new time."
      />
    </>
  );
}
