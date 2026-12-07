'use client';

import { use, useState } from 'react';
import { browser } from 'react-dom';

export default function BrowserInfo() {
  // Stops rendering on the server: the Suspense fallback is shown there instead.
  use(browser('Shows data that exists only in the browser.'));

  const [renderedAt] = useState(() => new Date().toLocaleTimeString('bg-BG'));
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex flex-col gap-4 rounded border p-4">
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        <dt className="font-medium">Rendered at</dt>
        <dd>{renderedAt}</dd>
        <dt className="font-medium">Window width</dt>
        <dd>{window.innerWidth}px</dd>
        <dt className="font-medium">Browser language</dt>
        <dd>{navigator.language}</dd>
      </dl>
      <button
        type="button"
        onClick={() => setClicks((count) => count + 1)}
        className="self-start rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black"
      >
        Clicks: {clicks}
      </button>
    </div>
  );
}
