import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Opens each page at the top, or at the section named in the address (/#projects). */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}
