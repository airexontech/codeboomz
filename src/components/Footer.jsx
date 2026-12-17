import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { COURSES } from '../data/coursesData';
import Logo from './Logo';
import { FDE_PATH, FDE_SLUG } from '../data/fde';
import {
  PHONE_DISPLAY, PHONE_E164, WHATSAPP_URL, normalizeIndianMobile, submitLead, trackPixel,
} from '../lib/leads';

const footerCourses = [
  ...COURSES.filter((c) => c.slug === FDE_SLUG),
  ...COURSES.filter((c) => c.slug !== FDE_SLUG),
].slice(0, 7);

function CallbackForm() {
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const n = normalizeIndianMobile(phone);
    if (!n) { setError('Enter a valid 10-digit mobile number'); return; }
    if (!consent) { setError('Please tick the box so we can call you'); return; }
    setState('sending');
    try {
      await submitLead({
        name: 'Callback request',
        phone: n,
        course: 'Not sure - need guidance',
        source: 'Footer call me back',
        consent: consent ? 'Yes' : 'No',
        message: `Marketing consent: ${consent ? `yes, ${new Date().toISOString()}` : 'no'}\nPage: ${window.location.href}`,
      });
      setState('success');
    } catch {
      setState('error');
    }
  };

  if (state === 'success') {
    return (
      <p className="cb-foot-done"><CheckCircle2 size={18} /> Thanks! We will call you on +91 {normalizeIndianMobile(phone)}.</p>
    );
  }

  return (
    <form data-clarity-mask="true" className="cb-foot-form" onSubmit={submit} noValidate>
      <label htmlFor="foot-phone" className="cb-sr">Mobile number</label>
      <div className="cb-foot-input">
        <span>+91</span>
        <input id="foot-phone" type="tel" inputMode="numeric" maxLength={14} placeholder="Mobile number"
          value={phone} onChange={(e) => { setPhone(e.target.value); setError(''); }} aria-invalid={!!error} />
      </div>
      {error && <span className="lead-error">{error}</span>}
      <label className="cb-foot-consent">
        <input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setError(''); }} required />
        <span>I agree to be contacted by call, SMS, WhatsApp and email about courses. I have read the{' '}
          <Link to="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</Link>.</span>
      </label>
      <button type="submit" className="cb-btn cb-btn-primary" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Call me back'} <ArrowRight size={16} />
      </button>
      {state === 'error' && <span className="lead-error">Couldn't send. Please call {PHONE_DISPLAY}.</span>}
    </form>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="cb-footer">
      <div className="cb-container cb-footer-grid">
        <div className="cb-foot-brand">
          <Link to="/" className="cb-logo cb-logo-light">
            <Logo light />
          </Link>
          <p>Tech and AI training institute in Kondapur, Hyderabad. Live online classes and classroom training with real projects.</p>
          <ul className="cb-foot-contact">
            <li><MapPin size={16} /> <span>Survey No.6, MR Prime, 1st floor, BP Raju Marg, Whitefields, Kondapur, Hyderabad, Telangana 500084</span></li>
            <li><Phone size={16} /> <a href={`tel:+${PHONE_E164}`} onClick={() => trackPixel('Contact', { method: 'call', placement: 'footer' })}>{PHONE_DISPLAY}</a></li>
            <li><MessageCircle size={16} /> <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackPixel('Contact', { method: 'whatsapp', placement: 'footer' })}>WhatsApp us</a></li>
            <li><Mail size={16} /> <a href="mailto:info@codeboomz.com">info@codeboomz.com</a></li>
            <li><Mail size={16} /> <a href="mailto:admissions@codeboomz.com">admissions@codeboomz.com</a></li>
          </ul>
        </div>

        <div>
          <h4>Courses</h4>
          <ul>
            {footerCourses.map((c) => (
              <li key={c.slug}>
                <Link to={c.slug === FDE_SLUG ? FDE_PATH : c.link}>
                  {c.slug === FDE_SLUG ? 'Forward Deployed Engineer' : c.title}
                </Link>
              </li>
            ))}
            <li><Link to="/courses">All programs</Link></li>
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/fde-readiness-check">FDE Readiness Check</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
          <h4 className="cb-foot-gap">Legal</h4>
          <ul>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms and Conditions</Link></li>
            <li><Link to="/refund-policy">Refund Policy</Link></li>
          </ul>
        </div>

        <div className="cb-foot-cta">
          <h4>Get a call back</h4>
          <p>Leave your number and our counsellor will call you.</p>
          <CallbackForm />
        </div>
      </div>

      <div className="cb-container cb-foot-local">
        Training in Hyderabad: Kondapur, Gachibowli, Madhapur, HITEC City and live online across India.
      </div>

      <div className="cb-foot-bottom">
        <div className="cb-container cb-foot-bottom-inner">
          <span>© {year} CodeBoomz. All rights reserved.</span>
          <span>
            <Link to="/privacy-policy">Privacy</Link> · <Link to="/terms">Terms</Link> · <Link to="/refund-policy">Refunds</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
