import type { Metadata } from 'next';
import { CodeBlock, Inline } from '../_components/docs';
import { changes, steps } from './content';

export const metadata: Metadata = {
  title: 'PPR - Partial Prerendering',
};

const diagram = `┌─────────────────────────────┐
│ Title, text, navigation     │  ← static shell from the build, arrives immediately
│ Static part                 │
├─────────────────────────────┤
│ Rendering dynamic part…     │  ← fallback while the server works
└─────────────────────────────┘
          ↓ a moment later, in the same response
│ Dynamic part: 17:13:45      │  ← rendered on request`;

export default function PprPage() {
  return (
    <article className="flex flex-col gap-10">
      <header className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold">PPR – Partial Prerendering</h1>
        <p className="rounded border border-amber-400 bg-amber-50 p-4 text-sm dark:bg-amber-950">
          <Inline text="This page only describes PPR. It is itself a regular static page, because PPR requires `cacheComponents`, which changes the rules for the whole project. The steps below show how to enable it." />
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">What is PPR</h2>
        <p>
          <Inline text="Until now, every page was either fully static (SSG, ISR) or fully dynamic (SSR). PPR mixes both in a single page. The static part is generated at build time and arrives immediately. The dynamic part is rendered on every request and added to the same response once it is ready. The boundary between the two is `<Suspense>`." />
        </p>
        <CodeBlock code={diagram} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">What changes in the project</h2>
        <p>
          <Inline text="`cacheComponents: true` does not affect only the PPR page. It changes the rules for all pages, so SSG, ISR and SSR have to be reworked." />
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2 pr-4 font-medium">Without PPR</th>
                <th className="py-2 font-medium">With PPR</th>
              </tr>
            </thead>
            <tbody>
              {changes.map((change) => (
                <tr key={change.before} className="border-b align-top">
                  <td className="py-2 pr-4">
                    <Inline text={change.before} />
                  </td>
                  <td className="py-2">
                    <Inline text={change.after} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold">Step by step</h2>
        <ol className="flex flex-col gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3">
              <h3 className="text-lg font-semibold">
                {index + 1}. {step.title}
              </h3>
              <p>
                <Inline text={step.description} />
              </p>
              {step.code && <CodeBlock code={step.code} file={step.file} />}
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">When to use PPR</h2>
        <p>
          <Inline text="It suits pages that are mostly the same for everyone but have a small personalized or live part. For example, a product page with stock levels and a cart, or an article with comments. The visitor sees the page immediately, without waiting for the slow part." />
        </p>
        <p>
          <Inline text="It does not suit pages that are entirely dynamic, because the gain is small. A fully static page does not need it either." />
        </p>
        <p>
          <Inline text="To roll back: remove `cacheComponents` and `partialPrefetching` from `next.config.ts` and restore the previous code of the pages." />
        </p>
      </section>
    </article>
  );
}
