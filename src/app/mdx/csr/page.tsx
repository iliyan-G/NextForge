import type { Metadata } from 'next';
import { Suspense } from 'react';
import MdxClient from './mdx-client';

export const metadata: Metadata = {
  title: 'MDX + CSR',
};

export default function MdxCsrPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">MDX + CSR</h1>
      <Suspense
        fallback={
          <p className="rounded border border-dashed p-4 text-zinc-500">
            Loading MDX in the browser…
          </p>
        }
      >
        <MdxClient />
      </Suspense>
    </>
  );
}
