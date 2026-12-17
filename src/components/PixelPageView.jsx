import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPixel } from '../lib/leads';
import { trackPage } from '../lib/journey';

/** Records the page in the visit history and sends a Meta Pixel PageView on every in-app page change (the first one is sent by index.html). */
export default function PixelPageView() {
  const { pathname } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    trackPage(pathname.replace(/(.)\/$/, '$1'));
    if (first.current) { first.current = false; return; }
    trackPixel('PageView');
  }, [pathname]);

  return null;
}
