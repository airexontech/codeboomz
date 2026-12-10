// Lead capture helpers shared by every enquiry form and contact button.

export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxdcKVHGyOML3W8ERfNB-See2r-OD22gqAjuFgCe5EVLzfbYdnoQ7U7Qkhm1W7I2_Rd/exec';

export const PHONE_DISPLAY = '+91 83280 83619';
export const PHONE_E164 = '918328083619';
export const WHATSAPP_URL = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
  'Hi Code Boomz! I have a query about your courses.'
)}`;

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
}

/**
 * Sends a lead to the Google Apps Script that writes to the leads sheet.
 * Phone and WhatsApp are sent as their own fields AND repeated at the top of
 * the message, so they are never lost even if the sheet script has not been
 * updated to store the new columns yet.
 *
 * Resolves when the request left the browser; rejects on a network error.
 * (The script is called in no-cors mode, so the browser cannot read whether
 * the sheet accepted it: keep the sheet script returning success.)
 */
export async function submitLead({ name, phone, whatsapp, email, course, message, source }) {
  const summary = [
    `Phone: +91 ${phone}`,
    `WhatsApp: ${whatsapp ? `+91 ${whatsapp}` : 'same as phone'}`,
    `Source: ${source}`,
  ].join(' | ');

  const body = new URLSearchParams();
  body.append('name', name);
  body.append('email', email || '');
  body.append('phone', `+91 ${phone}`);
  body.append('whatsapp', whatsapp ? `+91 ${whatsapp}` : `+91 ${phone}`);
  body.append('course', course || 'General Inquiry');
  body.append('source', source);
  body.append('message', message ? `${summary}\n\n${message}` : summary);

  await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', body, mode: 'no-cors' });
  trackPixel('Lead', { content_name: course || 'General Inquiry', content_category: source });
}
