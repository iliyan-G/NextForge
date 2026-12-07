import Link from 'next/link';

const links = [
  { href: '/mdx/ssg', label: 'SSG' },
  { href: '/mdx/ssr', label: 'SSR' },
  { href: '/mdx/isr', label: 'ISR' },
  { href: '/mdx/csr', label: 'CSR' },
  { href: '/mdx/ppr', label: 'PPR' },
  { href: '/mdx/static-export', label: 'Static Export' },
] as const;

export default function MdxLayout({ children }: LayoutProps<'/mdx'>) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <Link href="/mdx" className="font-semibold">
          MDX
        </Link>
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="underline">
            {link.label}
          </Link>
        ))}
      </nav>
      <article className="flex flex-col gap-4">{children}</article>
    </div>
  );
}
