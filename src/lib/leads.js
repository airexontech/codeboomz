// Lead capture helpers shared by every enquiry form and contact button.
import { AD_PARAMS, trackAction, visitSummary } from './journey';
import { trackAnalytics } from './analytics';

export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxV2KSf__1bn-JwOYbKQVobD6c7Ylj26Nv2TzM3RpqUdGJObNnalBRvOXk-IcUNHMX6-g/exec';

export const PHONE_DISPLAY = '+91 83280 83619';
export const PHONE_E164 = '918328083619';
export const EMAIL = 'info@codeboomz.com';
export const ADDRESS = 'Survey No.6, MR Prime, 1st floor, BP Raju Marg, Whitefields, Kondapur, Hyderabad, Telangana 500084';
export const whatsappUrl = (text = 'Hi CodeBoomz! I have a query about your courses.') =>
  `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(text)}`;
export const WHATSAPP_URL = whatsappUrl();

// Indian mobile number: 10 digits starting 6-9, optional +91 / 0 prefix.
export function normalizeIndianMobile(value) {
  const digits = (value || '').replace(/\D/g, '');
  const ten = digits.length === 12 && digits.startsWith('91') ? digits.slice(2)
    : digits.length === 11 && digits.startsWith('0') ? digits.slice(1)
    : digits;
  return /^[6-9]\d{9}$/.test(ten) ? ten : null;
}

export function trackPixel(event, params) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', event, params);
  }
  if (event === 'ViewContent') trackAnalytics('quiz_complete', params);
  if (typeof window !== 'undefined' && event === 'Contact') {
    const whatsapp = params?.method === 'whatsapp';
    trackAnalytics(whatsapp ? 'click_whatsapp' : 'click_call', params);
    trackAction(whatsapp ? 'Clicked WhatsApp' : 'Clicked Call');
  }
}

// Replies from crm/leads-crm.gs that mean the lead was definitely not stored.
const NOT_SAVED = ['Could not save', 'A valid phone number is required'];

/** true = the sheet confirmed the save, false = sent but not confirmed. Throws if it failed. */
async function sendToSheet(body) {
  let reply;
  try {
    reply = await (await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', body })).json();
  } catch {
    // Unreadable reply. If Google can be reached the lead was most likely received
    // (do not send it again: that would save it twice); if not, the visitor is offline.
    await fetch(GOOGLE_SCRIPT_URL, { mode: 'no-cors' });
    return false;
  }
  if (NOT_SAVED.includes(reply?.error)) throw new Error(reply.error);
  return reply?.result === 'success';
}

/**
 * Sends a lead to the Google Apps Script that writes to the leads sheet.
 * Phone and WhatsApp are sent as their own fields AND repeated at the top of
 * the message, so they are never lost even if the sheet script has not been
 * updated to store the new columns yet. The visit history (pages, time, traffic
 * source) is added the same way. The CRM script is crm/leads-crm.gs.
 *
 * Resolves when the lead was sent; rejects if the visitor is offline or the CRM
 * script says it could not save. generate_lead (the Google Ads conversion) fires
 * only when the script confirms the save with {"result":"success"}.
 */
export async function submitLead({ name, phone, whatsapp, email, course, message, source, consent = 'Not asked' }) {
  const visit = visitSummary();
  const summary = [
    `Phone: +91 ${phone}`,
    `WhatsApp: ${whatsapp ? `+91 ${whatsapp}` : 'same as phone'}`,
    `Source: ${source}`,
  ].join(' | ');
  const history = [
    `Came from: ${visit.source}`,
    `Time on site: ${visit.time} (${visit.device})`,
    `Pages: ${visit.pages}`,
    ...Object.entries(visit.ads).map(([k, v]) => `${k}: ${v}`),
  ].join('\n');

  const body = new URLSearchParams();
  body.append('name', name);
  body.append('email', email || '');
  body.append('phone', `+91 ${phone}`);
  body.append('whatsapp', whatsapp ? `+91 ${whatsapp}` : `+91 ${phone}`);
  body.append('course', course || 'General Inquiry');
  body.append('source', source);
  body.append('message', [summary, message, history].filter(Boolean).join('\n\n'));
  // Separate columns for the CRM sheet (ignored by the older script).
  body.append('note', message || '');
  body.append('consent', consent);
  body.append('came_from', visit.source);
  body.append('pages', visit.pages);
  body.append('page_count', String(visit.pageCount));
  body.append('time_on_site', visit.time);
  body.append('device', visit.device);

  AD_PARAMS.forEach((k) => body.append(k, visit.ads[k] || ''));
  body.append('page_url', window.location.href.split('#')[0].slice(0, 500));

  const saved = await sendToSheet(body);
  const details = { content_name: course || 'General Inquiry', content_category: source };
  trackPixel('Lead', details);
  if (saved) trackAnalytics('generate_lead', details);
}
