import { useEffect } from 'react';

export const SITE_URL = 'https://codeboomz.com';
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Sets the page title, meta description, canonical URL, Open Graph tags,
 * robots directive and optional page-level JSON-LD for the current route.
 */
export default function Seo({ title, description, path, noindex = false, jsonLd = null }) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const url = `${SITE_URL}${path || '/'}`;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', DEFAULT_IMAGE);
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    if (noindex) {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    } else {
      setCanonical(url);
    }

    const existing = document.getElementById('page-jsonld');
    if (existing) existing.remove();
    if (ld) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'page-jsonld';
      script.textContent = ld;
      document.head.appendChild(script);
    }
  }, [title, description, path, noindex, ld]);

  return null;
}
