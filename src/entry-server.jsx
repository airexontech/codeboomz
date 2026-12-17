import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App.jsx';

export { COURSES } from './data/coursesData';
export { POSTS } from './data/blog';
export { LANDING, landingPath } from './data/landing';

/** Renders one page to HTML at build time. */
export function render(url) {
  globalThis.__CB_HEAD__ = null;
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
  return { html, head: globalThis.__CB_HEAD__ };
}
