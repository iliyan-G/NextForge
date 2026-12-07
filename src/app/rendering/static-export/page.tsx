import type { Metadata } from 'next';
import { CodeBlock, Inline } from '../_components/docs';
import { type ModeSupport, steps, support } from './content';

export const metadata: Metadata = {
  title: 'Static Export',
};

const statusLabels: Record<ModeSupport['status'], string> = {
  yes: '✔ Works',
  partial: '~ Partially',
  no: '✗ Does not work',
};

export default function StaticExportPage() {
  return (
    <article className="flex flex-col gap-10">
      <header className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold">Static Export</h1>
        <p className="rounded border border-amber-400 bg-amber-50 p-4 text-sm dark:bg-amber-950">
          <Inline text="This page only describes Static Export. The project itself is not in this mode, because `output: export` disables SSR, Server Actions and PPR for all pages. The steps below show how to try it on a separate git branch." />
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">What is Static Export</h2>
        <p>
          <Inline text="With `output: export`, the `pnpm build` command creates an `out` folder with ready-made HTML, CSS and JavaScript files. The site does not need a Node.js server to run. The folder can be uploaded to any static file host or CDN." />
        </p>
        <p>
          <Inline text="Everything is computed once, at build time. After that nothing runs on the server, because there is no server. That is why only the modes that do not depend on a specific request work." />
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Which modes work</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2 pr-4 font-medium">Mode</th>
                <th className="py-2 pr-4 font-medium">Static Export</th>
                <th className="py-2 font-medium">Why</th>
              </tr>
            </thead>
            <tbody>
              {support.map((row) => (
                <tr key={row.mode} className="border-b align-top">
                  <td className="py-2 pr-4 font-medium">{row.mode}</td>
                  <td className="py-2 pr-4 whitespace-nowrap">
                    {statusLabels[row.status]}
                  </td>
                  <td className="py-2">
                    <Inline text={row.note} />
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
        <h2 className="text-2xl font-semibold">When to use Static Export</h2>
        <p>
          <Inline text="It suits sites where the content is the same for everyone and rarely changes: documentation, blogs, portfolios, landing pages. Also SPAs that fetch their data from an external API in the browser. Hosting is cheap or free, and the site is very fast." />
        </p>
        <p>
          <Inline text="It does not suit cases where you need something that runs on the server: login with cookies, personalization, forms with Server Actions, updates without a new build (ISR), or image optimization with `next/image` without an external loader." />
        </p>
      </section>
    </article>
  );
}
