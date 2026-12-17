import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL, trackPixel } from '../lib/leads';

/** Floating WhatsApp button for desktop (phones use the sticky bottom bar). */
export default function WhatsAppFloat() {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cb-wa-float"
      aria-label="Chat with CodeBoomz on WhatsApp"
      onClick={() => trackPixel('Contact', { method: 'whatsapp', placement: 'floating' })}>
      <MessageCircle size={26} />
    </a>
  );
}
