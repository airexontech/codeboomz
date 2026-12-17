import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { initAnalytics } from './lib/analytics';
import './index.css';
import './styles/v3.css';

initAnalytics();

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Pages built by scripts/prerender.mjs already contain their HTML, so React
// takes it over. Anything else (dev server, 404 page, /contact?course=...) is
// rendered from scratch.
const path = window.location.pathname.replace(/(.)\/$/, '$1');
const prefilled = path === '/contact' && window.location.search;
if (root.dataset.path === path && !prefilled) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
