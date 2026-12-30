import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { ROUTE_SEO } from './seo/seoConfig';


// Netlify serves each page with a trailing slash (/about/). Match that on hosts that do not redirect.
const { pathname, search, hash } = window.location;
if (pathname !== '/' && ROUTE_SEO[pathname]?.canonical) {
  window.history.replaceState(null, '', `${pathname}/${search}${hash}`);
}

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}

