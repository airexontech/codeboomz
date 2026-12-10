import React, { useState } from 'react';
import { Send, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { COURSES } from '../data/coursesData';
import {
  submitLead, normalizeIndianMobile, WHATSAPP_URL, PHONE_DISPLAY, PHONE_E164,
} from '../lib/leads';

export const FEATURED_SLUGS = [
  'forward-deployed-ai-engineer',
  'ai-powered-software-development',
  'generative-ai-agentic-ai',
];

const featured = FEATURED_SLUGS.map((s) => COURSES.find((c) => c.slug === s)).filter(Boolean);
const others = COURSES.filter((c) => !FEATURED_SLUGS.includes(c.slug));

/** Short homepage enquiry form: name, mobile, WhatsApp, course, mode. */
export default function EnquiryForm({ source = 'Homepage hero' }) {
  const [form, setForm] = useState({
    name: '', phone: '', sameWhatsapp: true, whatsapp: '', course: '', mode: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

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
    if (Object.keys(next).length) { setErrors(next); return; }

    setStatus('sending');
    try {
      await submitLead({
        name: form.name.trim(),
        phone,
        whatsapp,
        course: form.course,
        message: form.mode ? `Preferred mode: ${form.mode}` : '',
        source,
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="enquiry-card enquiry-success" role="status">
        <CheckCircle2 size={44} color="#10b981" />
        <h3>Thank you, {form.name.split(' ')[0]}!</h3>
        <p>Our admissions team will call you shortly on +91 {normalizeIndianMobile(form.phone)}.</p>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          <MessageCircle size={18} style={{ marginRight: 8 }} /> Chat on WhatsApp now
        </a>
      </div>
    );
  }

  return (
    <form className="enquiry-card" onSubmit={handleSubmit} noValidate>
      <h2 className="enquiry-title">Get course details &amp; fees</h2>
      <p className="enquiry-sub">Leave your number and our admissions team will call you back.</p>

      <div className="enq-field">
        <label htmlFor="enq-name">Full name</label>
        <input id="enq-name" name="name" type="text" autoComplete="name"
          value={form.name} onChange={update} placeholder="Your name" aria-invalid={!!errors.name} />
        {errors.name && <span className="enq-error">{errors.name}</span>}
      </div>

      <div className="enq-field">
        <label htmlFor="enq-phone">Mobile number</label>
        <div className="enq-phone">
          <span className="enq-prefix">+91</span>
          <input id="enq-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national"
            maxLength={14} value={form.phone} onChange={update} placeholder="10-digit mobile"
            aria-invalid={!!errors.phone} />
        </div>
        {errors.phone && <span className="enq-error">{errors.phone}</span>}
        <label className="enq-check">
          <input type="checkbox" name="sameWhatsapp" checked={form.sameWhatsapp} onChange={update} />
          This number is on WhatsApp
        </label>
      </div>

      {!form.sameWhatsapp && (
        <div className="enq-field">
          <label htmlFor="enq-whatsapp">WhatsApp number</label>
          <div className="enq-phone">
            <span className="enq-prefix">+91</span>
            <input id="enq-whatsapp" name="whatsapp" type="tel" inputMode="numeric" maxLength={14}
              value={form.whatsapp} onChange={update} placeholder="10-digit WhatsApp number"
              aria-invalid={!!errors.whatsapp} />
          </div>
          {errors.whatsapp && <span className="enq-error">{errors.whatsapp}</span>}
        </div>
      )}

      <div className="enq-field">
        <label htmlFor="enq-course">Course</label>
        <select id="enq-course" name="course" value={form.course} onChange={update} aria-invalid={!!errors.course}>
          <option value="">Choose a course</option>
          <optgroup label="Most popular">
            {featured.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
          </optgroup>
          <optgroup label="All programs">
            {others.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
          </optgroup>
          <option value="Not sure - need guidance">Not sure, need guidance</option>
        </select>
        {errors.course && <span className="enq-error">{errors.course}</span>}
      </div>

      <div className="enq-field">
        <span className="enq-label">Preferred mode</span>
        <div className="enq-modes">
          {['Online', 'Classroom (Kondapur)'].map((m) => (
            <label key={m} className={`enq-mode ${form.mode === m ? 'active' : ''}`}>
              <input type="radio" name="mode" value={m} checked={form.mode === m} onChange={update} />
              {m}
            </label>
          ))}
        </div>
      </div>

      <button type="submit" className="btn btn-primary enq-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request a call back'} <Send size={18} style={{ marginLeft: 8 }} />
      </button>

      {status === 'error' && (
        <p className="enq-error enq-error-box" role="alert">
          Couldn't send right now. Please call <a href={`tel:+${PHONE_E164}`}>{PHONE_DISPLAY}</a> or{' '}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
        </p>
      )}
      <p className="enq-note">
        <Phone size={14} /> Prefer to talk now? Call <a href={`tel:+${PHONE_E164}`}>{PHONE_DISPLAY}</a>
      </p>
    </form>
  );
}
