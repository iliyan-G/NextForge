'use client';

import { use, useState } from 'react';
import { browser } from 'react-dom';
import RenderDemo from '@/content/render-demo.mdx';

// The same MDX file, imported into a Client Component. Its compiled code
// is sent to the browser and rendered there, after JavaScript loads.
export default function MdxClient() {
  use(browser('Renders the MDX only in the browser.'));
  const [renderedAt] = useState(() => new Date().toLocaleString('en-GB'));

  return (
    <RenderDemo
      mode="CSR"
      renderedAt={renderedAt}
      where={`In the browser, window width ${window.innerWidth}px`}
      note="View the page source: this block is not in the HTML, only the fallback is."
    />
  );
}
