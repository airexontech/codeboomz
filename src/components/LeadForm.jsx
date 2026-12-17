import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Download, MessageCircle } from 'lucide-react';
import {
  submitLead, normalizeIndianMobile, whatsappUrl, PHONE_DISPLAY, PHONE_E164, trackPixel,
} from '../lib/leads';
import { trackAnalytics } from '../lib/analytics';
import { COURSES } from '../data/coursesData';
import { LANDING, syllabusPdf } from '../data/landing';

const OTHER_COURSES = COURSES.filter((c) => !LANDING.some((l) => l.courseSlug === c.slug)).map((c) => c.title);

const STATUSES = ['Student', 'Fresher', 'Working professional'];
const MODES = ['Classroom', 'Online', 'Need guidance'];
const CONSENT = 'By submitting, I agree to be contacted by CodeBoomz about this course by call, SMS or WhatsApp. See our Privacy Policy.';

/** Thank-you state: WhatsApp link, and the syllabus PDF when a course is known. */
function ThankYou({ lead, course, focus }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!focus) return;
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: 'center' });
  }, [focus]);
  const hello = course
    ? `Hi CodeBoomz! I requested details of the ${course.name} course. Please share the syllabus.`
    : 'Hi CodeBoomz! I booked a free demo class on your website.';
  return (
    <div className="lead-card lead-success" role="status" tabIndex={-1} ref={ref} data-clarity-mask="true">
      <CheckCircle2 size={48} className="lead-success-icon" />
      <h3>Thank you, {lead.name.split(' ')[0]}!</h3>
      <p>Our team will call you on +91 {lead.phone} to fix your free demo class.</p>
      <a href={whatsappUrl(hello)} target="_blank" rel="noopener noreferrer" className="cb-btn cb-btn-wa"
        onClick={() => trackPixel('Contact', { method: 'whatsapp', placement: 'thank_you' })}>
        <MessageCircle size={18} /> Chat on WhatsApp
      </a>
      {course && (
        <a href={syllabusPdf(course)} target="_blank" rel="noopener" className="cb-btn cb-btn-outline"
          onClick={() => trackAnalytics('syllabus_download', { course: course.key })}>
          <Download size={18} /> Download the syllabus (PDF)
        </a>
      )}
    </div>
  );
}

/**
 * Short lead form for the homepage and the ad landing pages.
 *   no `course`           homepage: asks which course
 *   `course`              landing page: asks for preferred mode and optional email
 *   `course` + `syllabus` name and mobile only, for the syllabus
 * Pass `lead` and `onDone` to share one thank-you state between forms on a page.
 */
export default function LeadForm({ course = null, syllabus = false, title = 'Book Your Free Demo Class', source, idPrefix, lead, onDone, tone = 'orange' }) {
  const [form, setForm] = useState({ name: '', phone: '', course: '', status: '', mode: '', email: '', consent: false });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | error
  const formRef = useRef(null);

  const id = (n) => `${idPrefix}-${n}`;
  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (state === 'sending') return;
    const phone = normalizeIndianMobile(form.phone);
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!phone) next.phone = 'Enter a valid 10-digit mobile number';
    if (!course && !form.course) next.course = 'Please choose a course';
    if (!syllabus && !form.status) next.status = 'Please choose your current status';
    if (course && !syllabus && !form.mode) next.mode = 'Please choose a mode';
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Check your email address';
    if (!form.consent) next.consent = 'Please tick this box so we can call you';
    if (Object.keys(next).length) {
      setErrors(next);
      const first = ['name', 'phone', 'course', 'status', 'mode', 'email', 'consent'].find((k) => next[k]);
      formRef.current?.elements.namedItem(first)?.focus();
      return;
    }
    setState('sending');
    try {
      await submitLead({
        name: form.name.trim(),
        phone,
        email: form.email.trim(),
        course: course ? course.name : form.course,
        source,
        consent: 'Course contact only',
        message: [
          syllabus && 'Asked for the syllabus on WhatsApp',
          form.status && `Current status: ${form.status}`,
          form.mode && `Preferred mode: ${form.mode}`,
          `Consent: ${new Date().toISOString()}, "${CONSENT}"`,
        ].filter(Boolean).join('\n'),
      });
      onDone({ name: form.name.trim(), phone, from: idPrefix });
    } catch {
      setState('error');
    }
  };

  if (lead) return <ThankYou lead={lead} course={course} focus={lead.from === idPrefix} />;

  const error = (n) => errors[n] && <span className="lead-error" id={id(`${n}-error`)}>{errors[n]}</span>;
  const aria = (n) => ({ 'aria-invalid': !!errors[n], 'aria-describedby': errors[n] ? id(`${n}-error`) : undefined });
  const select = (n, label, placeholder, options, groups = null) => (
    <div className="lead-field">
      <label htmlFor={id(n)}>{label}</label>
      <select id={id(n)} name={n} value={form[n]} onChange={update} {...aria(n)}>
        <option value="">{placeholder}</option>
        {groups
          ? groups.map(([g, list]) => <optgroup key={g} label={g}>{list.map((o) => <option key={o} value={o}>{o}</option>)}</optgroup>)
          : null}
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {error(n)}
    </div>
  );

  let label = 'Book a Free Demo Class';
  if (course) label = syllabus ? 'Get the Syllabus on WhatsApp' : 'Book My Free Demo Class';

  return (
    <form ref={formRef} data-clarity-mask="true" className="lead-card lf" onSubmit={submit} noValidate>
      <h2 className="lead-title">{title}</h2>
      <div className="lead-field">
        <label htmlFor={id('name')}>Full name</label>
        <input id={id('name')} name="name" type="text" autoComplete="name" value={form.name} onChange={update} {...aria('name')} />
        {error('name')}
      </div>
      <div className="lead-field">
        <label htmlFor={id('phone')}>Mobile / WhatsApp number</label>
        <div className="lead-phone">
          <span className="lead-prefix">+91</span>
          <input id={id('phone')} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={14}
            placeholder="10-digit number" value={form.phone} onChange={update} {...aria('phone')} />
        </div>
        {error('phone')}
      </div>
      {!course && select('course', 'Course interested in', 'Choose a course', ['Not sure'],
        [['Most popular', LANDING.map((c) => c.name)], ['Other courses', OTHER_COURSES]])}
      {!course && select('status', 'Current status', 'Choose one', STATUSES)}
      {course && !syllabus && (
        <>
          <div className="lf-two">
            {select('status', 'Current status', 'Choose one', STATUSES)}
            {select('mode', 'Preferred mode', 'Choose one', MODES)}
          </div>
          <div className="lead-field">
            <label htmlFor={id('email')}>Email <span className="lead-optional">(optional)</span></label>
            <input id={id('email')} name="email" type="email" autoComplete="email" value={form.email} onChange={update} {...aria('email')} />
            {error('email')}
          </div>
        </>
      )}
      <button type="submit" className={`cb-btn cb-btn-${tone} lead-submit`} disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : label} <ArrowRight size={18} />
      </button>
      <div>
        <label className="lead-check lead-consent">
          <input type="checkbox" name="consent" checked={form.consent} onChange={update} {...aria('consent')} />
          <span>{CONSENT.replace('Privacy Policy.', '')}<Link to="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</Link>.</span>
        </label>
        {error('consent')}
      </div>
      {state === 'error' && (
        <p className="lead-error lead-error-box" role="alert">
          Couldn't send right now. Please call <a href={`tel:+${PHONE_E164}`}>{PHONE_DISPLAY}</a> or{' '}
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
        </p>
      )}
    </form>
  );
}
