import type { Metadata } from 'next';
import Link from 'next/link';
import { Inline } from './_components/docs';
import { buildSymbols, choices, modes } from './_components/modes';

export const metadata: Metadata = {
  title: 'Rendering modes',
};

const hrefByName = Object.fromEntries(modes.map((m) => [m.name, m.href]));

export default function RenderingPage() {
  return (
    <article className="flex flex-col gap-12">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold">Rendering modes</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Where and when the HTML of a page is generated. Six modes in Next.js
          16: four with a live example in this project and two described step by
          step, because they change the rules for the whole project.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {modes.map((mode) => (
          <Link
            key={mode.href}
            href={mode.href}
            className="flex flex-col gap-2 rounded-lg border p-4 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold">{mode.name}</h2>
              <span
                className={`rounded px-2 py-0.5 text-xs ${
                  mode.kind === 'live'
                    ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                }`}
              >
                {mode.kind === 'live' ? 'live example' : 'guide'}
              </span>
            </div>
            <p className="text-xs text-zinc-500">{mode.title}</p>
            <p className="text-sm">
              <Inline text={mode.summary} />
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              <Inline text={mode.api} />
            </p>
            <p className="mt-auto text-xs text-zinc-500">For: {mode.goodFor}</p>
          </Link>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-xs text-zinc-500">
                <th className="py-2 pr-4 font-medium">Mode</th>
                <th className="py-2 pr-4 font-medium">Where</th>
                <th className="py-2 pr-4 font-medium">When</th>
                <th className="py-2 pr-4 font-medium">Freshness</th>
                <th className="py-2 pr-4 font-medium">Build</th>
                <th className="py-2 font-medium">Server</th>
              </tr>
            </thead>
            <tbody>
              {modes.map((mode) => (
                <tr key={mode.href} className="border-b align-top">
                  <td className="py-2 pr-4 font-medium whitespace-nowrap">
                    <Link href={mode.href} className="underline">
                      {mode.name}
                    </Link>
                  </td>
                  <td className="py-2 pr-4">{mode.where}</td>
                  <td className="py-2 pr-4">{mode.when}</td>
                  <td className="py-2 pr-4">{mode.fresh}</td>
                  <td className="py-2 pr-4 whitespace-nowrap">
                    <Inline text={mode.build} />
                  </td>
                  <td className="py-2">{mode.server}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid gap-8 sm:grid-cols-2">
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Which mode to choose</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {choices.map((choice) => (
              <li key={choice.question} className="flex justify-between gap-4">
                <span>{choice.question}</span>
                <Link
                  href={hrefByName[choice.answer]}
                  className="font-medium whitespace-nowrap underline"
                >
                  {choice.answer}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Symbols in pnpm build</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {buildSymbols.map((item) => (
              <li key={item.symbol} className="flex gap-3">
                <span className="w-4 font-mono">{item.symbol}</span>
                <span>
                  <Inline text={item.meaning} />
                </span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-zinc-500">
            <Inline text="In `pnpm dev` everything renders on every request. The differences show up after `pnpm build && pnpm start`." />
          </p>
        </section>
      </div>
    </article>
  );
}
