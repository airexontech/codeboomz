// Small building blocks shared by the homepage, the FDE page and others.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight, MessageCircle, Phone, Building2, Cpu, UserRound } from 'lucide-react';
import { FDE_ROLE_SIDES } from '../data/fde';
import { PHONE_DISPLAY, PHONE_E164, WHATSAPP_URL, trackPixel } from '../lib/leads';
import { openDemo } from '../lib/ui';

export function SectionHead({ eyebrow, title, sub, center = false }) {
  return (
    <div className={`cb-section-head reveal ${center ? 'center' : ''}`}>
      {eyebrow && <span className="cb-kicker">{eyebrow}</span>}
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function faqJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function FaqList({ items, startClosed = false }) {
  const [open, setOpen] = useState(startClosed ? -1 : 0);
  return (
    <div className="cb-faq reveal">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`cb-faq-item ${isOpen ? 'open' : ''}`}>
            <button type="button" className="cb-faq-q" aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}>
              <span>{it.q}</span>
              <ChevronDown size={20} />
            </button>
            <div className="cb-faq-a" hidden={!isOpen}><p>{it.a}</p></div>
          </div>
        );
      })}
    </div>
  );
}

/** Customer side, FDE in the middle, AI platform side. */
export function RoleDiagram() {
  return (
    <div className="cb-role reveal" aria-label="Where a Forward Deployed Engineer works">
      <div className="cb-role-side">
        <span className="cb-role-icon"><Building2 size={22} /></span>
        <h4>The customer</h4>
        <ul>{FDE_ROLE_SIDES.customer.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="cb-role-link" aria-hidden="true"><span /></div>
      <div className="cb-role-side cb-role-center">
        <span className="cb-role-icon"><UserRound size={22} /></span>
        <h4>Forward Deployed Engineer</h4>
        <ul>{FDE_ROLE_SIDES.fde.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="cb-role-link" aria-hidden="true"><span /></div>
      <div className="cb-role-side">
        <span className="cb-role-icon"><Cpu size={22} /></span>
        <h4>The AI platform</h4>
        <ul>{FDE_ROLE_SIDES.platform.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </div>
  );
}

export function FinalCta({ title = 'Not sure which course is right for you?', sub, source = 'Final CTA', course = '' }) {
  return (
    <section className="cb-section">
      <div className="cb-container">
        <div className="cb-final reveal">
          <div>
            <h2>{title}</h2>
            <p>{sub || 'Talk to a counsellor. We will understand your background and suggest the right path, with fees and batch timings.'}</p>
          </div>
          <div className="cb-final-actions">
            <button type="button" className="cb-btn cb-btn-white cb-btn-lg" onClick={() => openDemo({ source, course })}>
              Book Free Demo <ArrowRight size={18} />
            </button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cb-btn cb-btn-wa cb-btn-lg"
              onClick={() => trackPixel('Contact', { method: 'whatsapp', placement: source })}>
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a href={`tel:+${PHONE_E164}`} className="cb-final-phone"
              onClick={() => trackPixel('Contact', { method: 'call', placement: source })}>
              <Phone size={16} /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReadinessPromo() {
  return (
    <div className="cb-quiz-promo reveal">
      <div>
        <span className="cb-kicker">Free, 3 minutes</span>
        <h3>Are you ready to become a Forward Deployed Engineer?</h3>
        <p>Answer 12 quick questions. See your score across 5 skill areas and what to learn next.</p>
      </div>
      <Link to="/fde-readiness-check" className="cb-btn cb-btn-primary cb-btn-lg">
        Take the Readiness Check <ArrowRight size={18} />
      </Link>
    </div>
  );
}
