export function Inline({ text }: { text: string }) {
  return text.split('`').map((part, index) =>
    index % 2 === 1 ? (
      <code
        key={index}
        className="rounded bg-zinc-100 px-1 text-sm dark:bg-zinc-800"
      >
        {part}
      </code>
    ) : (
      part
    ),
  );
}

export function CodeBlock({ code, file }: { code: string; file?: string }) {
  return (
    <figure className="flex flex-col gap-1">
      {file && (
        <figcaption className="font-mono text-xs text-zinc-500">
          {file}
        </figcaption>
      )}
      <pre className="overflow-x-auto rounded bg-zinc-100 p-4 text-xs leading-5 dark:bg-zinc-900">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
