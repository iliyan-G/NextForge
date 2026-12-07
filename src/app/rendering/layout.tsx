import Link from 'next/link';
import { modes } from './_components/modes';

export default function RenderingLayout({
  children,
}: LayoutProps<'/rendering'>) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <Link href="/rendering" className="font-semibold">
          Rendering
        </Link>
        {modes.map((mode) => (
          <Link key={mode.href} href={mode.href} className="underline">
            {mode.name}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  );
}
