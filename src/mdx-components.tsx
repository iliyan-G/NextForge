import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';

// Global MDX components: every markdown element in every .mdx file is
// rendered through these. Required by @next/mdx in the App Router.
const components: MDXComponents = {
  h1: (props) => <h1 className="text-3xl font-semibold" {...props} />,
  h2: (props) => <h2 className="mt-4 text-2xl font-semibold" {...props} />,
  h3: (props) => <h3 className="mt-2 text-lg font-semibold" {...props} />,
  p: (props) => <p className="leading-7" {...props} />,
  ul: (props) => <ul className="list-disc space-y-1 pl-6" {...props} />,
  ol: (props) => <ol className="list-decimal space-y-1 pl-6" {...props} />,
  a: ({ href = '', ...props }) => (
    <Link href={href} className="underline" {...props} />
  ),
  code: (props) => (
    <code
      className="rounded bg-zinc-100 px-1 text-sm dark:bg-zinc-800"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="overflow-x-auto rounded bg-zinc-100 p-4 text-xs leading-5 dark:bg-zinc-900 [&>code]:bg-transparent [&>code]:p-0"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="rounded border border-amber-400 bg-amber-50 p-4 text-sm dark:bg-amber-950"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
