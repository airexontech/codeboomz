import { useEffect } from 'react';

export const SITE_URL = 'https://codeboomz.com';

/** Share image for a page: /blog/x -> /og/blog-x.png, / -> /og/home.png */
export function ogImagePath(path = '/') {
  const name = path.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';
  return `/og/${name}.png`;
}

/** Breadcrumb data for Google. items: [['Courses', '/courses'], ...] after Home. */
export function breadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}`,
    })),
  };
}

/** Everything that goes in <head> for a page. Used in the browser and by scripts/prerender.mjs. */
export function headFor({ title, description, path = '/', noindex = false, jsonLd = null, image, type = 'website', published }) {
  const url = `${SITE_URL}${path}`;
  const img = `${SITE_URL}${image || ogImagePath(noindex ? '/' : path)}`;
  const metas = [
    ['name', 'description', description],
    ['name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
    ['property', 'og:type', type],
    ['property', 'og:locale', 'en_IN'],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', url],
    ['property', 'og:image', img],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', title],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', img],
  ];
  if (published) metas.push(['property', 'article:published_time', published]);
  return { title, metas, canonical: noindex ? null : url, jsonLd: jsonLd ? JSON.stringify(jsonLd) : null };
}

/**
 * Sets the page title, meta description, canonical URL, share tags,
 * robots directive and optional page-level JSON-LD for the current route.
 */
export default function Seo(props) {
  const head = headFor(props);
  const key = JSON.stringify(head);

  // Build-time rendering: hand the head data to scripts/prerender.mjs.
  if (import.meta.env.SSR) globalThis.__CB_HEAD__ = head;

  useEffect(() => {
    const h = JSON.parse(key);
    document.title = h.title;
    if (!h.metas.some(([, k]) => k === 'article:published_time')) {
      document.head.querySelector('meta[property="article:published_time"]')?.remove();
    }
    h.metas.forEach(([attr, name, content]) => {
      let el = document.head.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    });

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!h.canonical) link?.remove();
    else {
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', h.canonical);
    }

    document.getElementById('page-jsonld')?.remove();
    if (h.jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'page-jsonld';
      script.textContent = h.jsonLd;
      document.head.appendChild(script);
    }
  }, [key]);

  return null;
}
