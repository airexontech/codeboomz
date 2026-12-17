import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { COURSES } from '../data/coursesData';
import { FDE_SLUG } from '../data/fde';
import {
  submitLead, normalizeIndianMobile, WHATSAPP_URL, PHONE_DISPLAY, PHONE_E164,
} from '../lib/leads';

export const FEATURED_SLUGS = [
  FDE_SLUG,
  'ai-powered-software-development',
  'generative-ai-agentic-ai',
];

const featured = FEATURED_SLUGS.map((s) => COURSES.find((c) => c.slug === s)).filter(Boolean);
const others = COURSES.filter((c) => !FEATURED_SLUGS.includes(c.slug));

export const STATUS_OPTIONS = [
  'College student',
  'Fresh graduate',
  'Working in IT',
  'Working, non-IT',
  'Career break',
];

export const CONSENT_TEXT =
  'I agree to be contacted by CodeBoomz by call, SMS, WhatsApp and email about courses and offers. I have read the Privacy Policy.';

// Shorter wording for the compact form. The exact text shown is saved with the lead.
export const CONSENT_TEXT_SHORT =
  'Contact me by call, SMS, WhatsApp and email about courses and offers. I have read the Privacy Policy.';

/**
 * Phone-first lead form used in the homepage hero, the Book Free Demo pop-up,
 * course pages and the readiness check. Fields: name, mobile (+WhatsApp),
 * course, current status, preferred mode and an optional marketing consent.
 * `compact` (homepage hero) shows only name, mobile, course and consent, with
 * labels kept for screen readers.
 */
export default function EnquiryForm({
  source = 'Website',
  defaultCourse = '',
  title = 'Book a free demo class',
  subtitle = 'Leave your number. Our counsellor will call you back with course details, fees and batch timings.',
  submitLabel = 'Book Free Demo',
  extraMessage = '',
  compact = false,
  idPrefix = 'enq',
}) {
  const [form, setForm] = useState({
    name: '', phone: '', sameWhatsapp: true, whatsapp: '',
    course: defaultCourse, status: '', mode: '', consent: false,
  });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | success | error

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const phone = normalizeIndianMobile(form.phone);
    const whatsapp = form.sameWhatsapp ? null : normalizeIndianMobile(form.whatsapp);
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!phone) next.phone = 'Enter a valid 10-digit mobile number';
    if (!form.sameWhatsapp && !whatsapp) next.whatsapp = 'Enter a valid WhatsApp number';
    if (!form.course) next.course = 'Please choose a course';
    if (!form.consent) next.consent = 'Please tick this box so we can contact you';
    if (Object.keys(next).length) { setErrors(next); return; }

    const lines = [
      form.status && `Current status: ${form.status}`,
      form.mode && `Preferred mode: ${form.mode}`,
      `Marketing consent: ${form.consent ? `yes, ${new Date().toISOString()}, "${compact ? CONSENT_TEXT_SHORT : CONSENT_TEXT}"` : 'no'}`,
      `Page: ${window.location.href}`,
      extraMessage,
    ].filter(Boolean);

    setState('sending');
    try {
      await submitLead({
        name: form.name.trim(),
        phone,
        whatsapp,
        course: form.course,
        message: lines.join('\n'),
        consent: form.consent ? 'Yes' : 'No',
        source,
      });
      setState('success');
    } catch {
      setState('error');
    }
  };

  const id = (name) => `${idPrefix}-${name}`;

  if (state === 'success') {
    return (
      <div className="lead-card lead-success" role="status" data-clarity-mask="true">
        <CheckCircle2 size={48} className="lead-success-icon" />
        <h3>Thank you, {form.name.trim().split(' ')[0]}!</h3>
        <p>Our counsellor will call you on +91 {normalizeIndianMobile(form.phone)} to fix your demo class.</p>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cb-btn cb-btn-wa">
          <MessageCircle size={18} /> Chat on WhatsApp now
        </a>
      </div>
    );
  }

  return (
    <form data-clarity-mask="true" className={`lead-card ${compact ? 'lead-compact' : ''}`} onSubmit={handleSubmit} noValidate>
      {title && <h2 className="lead-title">{title}</h2>}
      {subtitle && <p className="lead-sub">{subtitle}</p>}

      <div className="lead-field">
        <label htmlFor={id('name')}>Full name</label>
        <input id={id('name')} name="name" type="text" autoComplete="name"
          value={form.name} onChange={update} placeholder="Your name" aria-invalid={!!errors.name} />
        {errors.name && <span className="lead-error">{errors.name}</span>}
      </div>

      <div className="lead-field">
        <label htmlFor={id('phone')}>Mobile number</label>
        <div className="lead-phone">
          <span className="lead-prefix">+91</span>
          <input id={id('phone')} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national"
            maxLength={14} value={form.phone} onChange={update} placeholder="10-digit mobile number"
            aria-invalid={!!errors.phone} />
        </div>
        {errors.phone && <span className="lead-error">{errors.phone}</span>}
        <label className="lead-check">
          <input type="checkbox" name="sameWhatsapp" checked={form.sameWhatsapp} onChange={update} />
          <span>This number is on WhatsApp</span>
        </label>
      </div>

      {!form.sameWhatsapp && (
        <div className="lead-field">
          <label htmlFor={id('whatsapp')}>WhatsApp number</label>
          <div className="lead-phone">
            <span className="lead-prefix">+91</span>
            <input id={id('whatsapp')} name="whatsapp" type="tel" inputMode="numeric" maxLength={14}
              value={form.whatsapp} onChange={update} placeholder="10-digit WhatsApp number"
              aria-invalid={!!errors.whatsapp} />
          </div>
          {errors.whatsapp && <span className="lead-error">{errors.whatsapp}</span>}
        </div>
      )}

      <div>
        <div className="lead-field">
          <label htmlFor={id('course')}>Course</label>
          <select id={id('course')} name="course" value={form.course} onChange={update} aria-invalid={!!errors.course}>
            <option value="">{compact ? 'Which course interests you?' : 'Choose a course'}</option>
            <optgroup label="Most popular">
              {featured.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
            </optgroup>
            <optgroup label="All programs">
              {others.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
            </optgroup>
            <option value="Not sure - need guidance">Not sure, need guidance</option>
          </select>
          {errors.course && <span className="lead-error">{errors.course}</span>}
        </div>

        {!compact && (
          <div className="lead-field">
            <label htmlFor={id('status')}>You are <span className="lead-optional">(optional)</span></label>
            <select id={id('status')} name="status" value={form.status} onChange={update}>
              <option value="">Select</option>
              {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        )}
      </div>

      {!compact && (
        <div className="lead-field">
          <span className="lead-label">Preferred mode</span>
          <div className="lead-modes">
            {['Online', 'Classroom (Kondapur)'].map((m) => (
              <label key={m} className={`lead-mode ${form.mode === m ? 'active' : ''}`}>
                <input type="radio" name="mode" value={m} checked={form.mode === m} onChange={update} />
                {m}
              </label>
            ))}
          </div>
        </div>
      )}

      <label className="lead-check lead-consent">
        <input type="checkbox" name="consent" checked={form.consent} onChange={update} required aria-invalid={!!errors.consent} />
        <span>
          {(compact ? CONSENT_TEXT_SHORT : CONSENT_TEXT).replace('Privacy Policy.', '')}
          <Link to="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</Link>.
        </span>
      </label>
      {errors.consent && <span className="lead-error" role="alert">{errors.consent}</span>}

      <button type="submit" className="cb-btn cb-btn-primary lead-submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : submitLabel} <ArrowRight size={18} />
      </button>

      {state === 'error' && (
        <p className="lead-error lead-error-box" role="alert">
          Couldn't send right now. Please call <a href={`tel:+${PHONE_E164}`}>{PHONE_DISPLAY}</a> or{' '}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
        </p>
      )}
      <p className="lead-note">
        <Phone size={14} /> Prefer to talk now? Call <a href={`tel:+${PHONE_E164}`}>{PHONE_DISPLAY}</a>
      </p>
    </form>
  );
}
