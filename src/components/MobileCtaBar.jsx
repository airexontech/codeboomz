import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, Send } from 'lucide-react';
import { PHONE_E164, WHATSAPP_URL, trackPixel } from '../lib/leads';

/** Sticky bottom bar on phones: Call, WhatsApp and Enquire. Hidden on desktop by CSS. */
export default function MobileCtaBar() {
  const { pathname } = useLocation();
  const enquireHref = pathname === '/' ? '#enquire' : '/contact';

  return (
    <nav className="mobile-cta-bar" aria-label="Quick contact">
      <a href={`tel:+${PHONE_E164}`} className="mcta mcta-call"
        onClick={() => trackPixel('Contact', { method: 'call', placement: 'sticky_bar' })}>
        <Phone size={18} /> Call
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mcta mcta-wa"
        onClick={() => trackPixel('Contact', { method: 'whatsapp', placement: 'sticky_bar' })}>
        <MessageCircle size={18} /> WhatsApp
      </a>
      {enquireHref.startsWith('#') ? (
        <a href={enquireHref} className="mcta mcta-enquire"><Send size={18} /> Enquire</a>
      ) : (
        <Link to={enquireHref} className="mcta mcta-enquire"><Send size={18} /> Enquire</Link>
      )}
    </nav>
  );
}
