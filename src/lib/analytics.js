// Google Analytics 4 and Microsoft Clarity.
// Paste the two IDs here. While they are null nothing is loaded.
export const GA_ID = null; // looks like 'G-XXXXXXXXXX'
export const CLARITY_ID = null; // looks like 'abcd1234ef'

const LIVE_HOSTS = ['codeboomz.com', 'www.codeboomz.com'];

function addScript(src) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/** Runs once at start-up, on the live site only, so localhost visits are never counted. */
export function initAnalytics() {
  if (!LIVE_HOSTS.includes(window.location.hostname)) return;
  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    // In-app page changes are counted by GA4's "Enhanced measurement" (on by default).
    window.gtag('config', GA_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
  }
  if (CLARITY_ID) {
    window.clarity = window.clarity || function clarity() { (window.clarity.q = window.clarity.q || []).push(arguments); };
    addScript(`https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`);
  }
}

/**
 * Sends an event to Google Analytics. Never pass names or phone numbers.
 * Import these into Google Ads: generate_lead (primary), then click_call,
 * click_whatsapp and syllabus_download (secondary).
 */
export function trackAnalytics(event, params) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
}
