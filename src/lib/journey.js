// Remembers this visit (pages seen, active time on each, where the visitor came
// from) in the browser tab only. Nothing is sent anywhere unless the visitor
// submits a form; then submitLead() adds it to the enquiry.
// Described to visitors on /privacy-policy: keep the two in step.

const KEY = 'cb-visit';
const MAX_PAGES = 40;
const UNKNOWN = 'Direct or unknown';

let visit = null;
let activeSince = null; // when the current page last became visible

const clip = (s, n = 80) => String(s || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, n);

const REFERRERS = [
  [/(^|\.)google\./, 'Google search'],
  [/(^|\.)bing\.com$/, 'Bing search'],
  [/(^|\.)(instagram\.com)$/, 'Instagram'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'Facebook'],
  [/(^|\.)(youtube\.com|youtu\.be)$/, 'YouTube'],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, 'LinkedIn'],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, 'WhatsApp'],
  [/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com)$/, 'AI assistant'],
];

/** Plain-language traffic source from the landing URL and referrer. */
export function detectSource(search, referrer, ownHost) {
  const q = new URLSearchParams(search);
  const utm = ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => clip(q.get(k), 60)).filter(Boolean);
  if (utm.length) return utm.join(' / ');
  if (q.get('gclid')) return 'Google ad';
  let host = '';
  try { host = new URL(referrer).hostname; } catch { /* no referrer */ }
  const known = [...REFERRERS].reverse().find(([re]) => re.test(host));
  if (known) return known[1];
  if (q.get('fbclid')) return 'Facebook or Instagram';
  if (!host || host === ownHost) return UNKNOWN;
  return clip(host);
}

/** Ad details in the landing address, saved with the lead for Google Ads reports. */
export const AD_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid'];
function adParams(search) {
  const q = new URLSearchParams(search);
  return Object.fromEntries(AD_PARAMS.map((k) => [k, clip(q.get(k), 200)]).filter(([, v]) => v));
}

function pageLabel(path) {
  const names = { '/': 'Home', '/courses': 'All courses', '/fde-readiness-check': 'FDE quiz' };
  if (names[path]) return names[path];
  const last = path.split('/').filter(Boolean).pop() || path;
  const text = clip(last.replace(/-/g, ' '), 60);
  const name = text.charAt(0).toUpperCase() + text.slice(1);
  if (path.startsWith('/courses/')) return `Course: ${name}`;
  if (path.startsWith('/blog/')) return `Blog: ${name}`;
  if (path.startsWith('/lp/')) return `Ad page: ${name}`;
  return name;
}

export function formatSeconds(total) {
  const s = Math.round(total);
  if (s < 60) return `${s} sec`;
  const m = Math.floor(s / 60);
  return s % 60 ? `${m} min ${s % 60} sec` : `${m} min`;
}

function load() {
  if (visit) return visit;
  try { visit = JSON.parse(sessionStorage.getItem(KEY)); } catch { /* private mode */ }
  const source = detectSource(window.location.search, document.referrer, window.location.hostname);
  if (!visit || !Array.isArray(visit.steps)) visit = { source, steps: [] };
  // Came back through an ad or search in the same tab: keep the useful source.
  else if (visit.source === UNKNOWN) visit.source = source;
  const ads = adParams(window.location.search);
  if (Object.keys(ads).length || !visit.ads) visit.ads = ads;
  return visit;
}

function save() {
  try { sessionStorage.setItem(KEY, JSON.stringify(visit)); } catch { /* private mode */ }
}

// Adds the time since the page was last visible to the current step.
function flush() {
  if (activeSince === null) return;
  const now = Date.now();
  const step = [...visit.steps].reverse().find((s) => s.p);
  if (step) step.s += (now - activeSince) / 1000;
  activeSince = now;
  save();
}

let listening = false;

export function trackPage(path) {
  load();
  flush();
  const last = [...visit.steps].reverse().find((s) => s.p);
  if (!last || last.p !== path) {
    visit.steps.push({ p: path, s: 0 });
    visit.steps = visit.steps.slice(-MAX_PAGES);
  }
  activeSince = document.visibilityState === 'visible' ? Date.now() : null;
  save();
  if (!listening) {
    listening = true;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') { flush(); activeSince = null; } else activeSince = Date.now();
    });
    window.addEventListener('pagehide', flush);
  }
}

/** Notes an action such as a WhatsApp click in the visit history. */
export function trackAction(label) {
  load();
  visit.steps.push({ a: clip(label, 60) });
  visit.steps = visit.steps.slice(-MAX_PAGES);
  save();
}

export function visitSummary() {
  load();
  flush();
  const pages = visit.steps.filter((s) => s.p);
  return {
    source: visit.source,
    ads: visit.ads,
    pages: visit.steps.map((s) => (s.p ? `${pageLabel(s.p)} (${formatSeconds(s.s)})` : `[${s.a}]`)).join(' > '),
    pageCount: pages.length,
    time: formatSeconds(pages.reduce((n, s) => n + s.s, 0)),
    device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Mobile' : /iPad|Tablet/i.test(navigator.userAgent) ? 'Tablet' : 'Computer',
  };
}
