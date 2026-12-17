import React from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, MessageCircle, CalendarCheck } from 'lucide-react';
import { PHONE_E164, WHATSAPP_URL, trackPixel } from '../lib/leads';
import { openDemo } from '../lib/ui';

/** Sticky bottom bar on phones: Call, WhatsApp and Book Free Demo. Hidden on desktop by CSS. */
export default function MobileCtaBar() {
  const { pathname } = useLocation();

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
      <button type="button" className="mcta mcta-enquire"
        onClick={() => openDemo({ source: `Mobile sticky bar (${pathname})` })}>
        <CalendarCheck size={18} /> Free Demo
      </button>
    </nav>
  );
}
