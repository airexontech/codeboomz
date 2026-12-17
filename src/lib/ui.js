import { useEffect } from 'react';

// Opens the "Book Free Demo" pop-up from anywhere on the site.
export function openDemo(detail = {}) {
  window.dispatchEvent(new CustomEvent('cb:open-demo', { detail }));
}

/**
 * Fades sections in as they scroll into view. Add the class "reveal" to any
 * element; this hook adds "is-visible" once it is on screen. Elements are
 * shown at once for people who prefer reduced motion (handled in CSS).
 */
export function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
