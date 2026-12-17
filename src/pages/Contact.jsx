import React, { useState, useEffect } from 'react';
import Seo, { breadcrumb } from '../components/Seo';
import { Link, useLocation } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, Send, CheckCircle2, 
  ChevronDown, Check, Linkedin, Twitter, Instagram 
} from 'lucide-react';
import { COURSES } from '../data/coursesData';

import { submitLead, normalizeIndianMobile, trackPixel, WHATSAPP_URL, PHONE_DISPLAY, PHONE_E164 } from '../lib/leads';

export default function Contact() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sameWhatsapp: true,
    whatsapp: '',
    course: '',
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Pre-fill course from query param if available
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const courseParam = params.get('course');
    const planParam = params.get('plan');
    if (courseParam) {
      setFormData((prev) => ({ ...prev, course: courseParam }));
    } else if (planParam) {
      setFormData((prev) => ({
        ...prev,
        message: `I am interested in enrolling in the ${planParam} plan. Please contact me with details.`
      }));
    }
  }, [location.search]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSelectCourse = (courseName) => {
    setFormData((prev) => ({ ...prev, course: courseName }));
    setDropdownOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const phone = normalizeIndianMobile(formData.phone);
    const whatsapp = formData.sameWhatsapp ? null : normalizeIndianMobile(formData.whatsapp);
    const next = {};
    if (!phone) next.phone = 'Enter a valid 10-digit mobile number';
    if (!formData.sameWhatsapp && !whatsapp) next.whatsapp = 'Enter a valid WhatsApp number';
    if (!formData.consent) next.consent = 'Please tick this box so we can contact you';
    if (Object.keys(next).length) { setErrors(next); return; }

    setStatus('sending');
    try {
      await submitLead({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone,
        whatsapp,
        course: formData.course,
        message: formData.message,
        source: 'Contact page',
        consent: 'Yes',
      });
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', sameWhatsapp: true, whatsapp: '', course: '', message: '', consent: false });
    } catch (err) {
      console.error('Submission error:', err);
      setStatus('error');
    }
  };

  return (
    <>
    <Seo
      title="Contact CodeBoomz | Kondapur, Hyderabad"
      description="Call +91 83280 83619 or email admissions@codeboomz.com to ask about courses, fees and upcoming batches at CodeBoomz, Kondapur, Hyderabad."
      path="/contact"
      jsonLd={{ '@context': 'https://schema.org', ...breadcrumb([['Contact', '/contact']]) }}
    />
    <div className="contact-page-wrapper">
      {/* Contact Header */}
      <div className="contact-header">
        <h1 className="contact-title">
          Contact CodeBoomz <br />
          <span className="highlight">in Kondapur, Hyderabad</span>
        </h1>
        <p className="contact-subtitle">
          Confused about which course to pick? Just give us a call! We'll help you find
          the perfect program, discuss pricing, and map out your career roadmap. We
          provide exclusive online services to ensure you get the best tech education
          from anywhere.
        </p>
      </div>

      <div className="contact-content container">
        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-form-card">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} data-clarity-mask="true">
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Mobile Number</label>
                  <div className="enq-phone contact-phone">
                    <span className="enq-prefix">+91</span>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={14}
                      className="form-input"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile"
                      aria-invalid={!!errors.phone}
                      required
                    />
                  </div>
                  {errors.phone && <span className="enq-error">{errors.phone}</span>}
                  <label className="enq-check">
                    <input type="checkbox" name="sameWhatsapp" checked={formData.sameWhatsapp} onChange={handleChange} />
                    This number is on WhatsApp
                  </label>
                </div>
              </div>

              {!formData.sameWhatsapp && (
                <div className="form-group">
                  <label htmlFor="whatsapp">WhatsApp Number</label>
                  <div className="enq-phone contact-phone">
                    <span className="enq-prefix">+91</span>
                    <input
                      id="whatsapp"
                      type="tel"
                      name="whatsapp"
                      inputMode="numeric"
                      maxLength={14}
                      className="form-input"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="10-digit WhatsApp number"
                      aria-invalid={!!errors.whatsapp}
                    />
                  </div>
                  {errors.whatsapp && <span className="enq-error">{errors.whatsapp}</span>}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email Address (optional)</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@example.com"
                />
              </div>

              {/* Custom Course Dropdown */}
              <div className="form-group">
                <label>What are you looking for?</label>
                <div className="custom-dropdown-container">
                  <div
                    className={`dropdown-trigger ${dropdownOpen ? 'open' : ''} ${
                      formData.course ? 'has-value' : ''
                    }`}
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  >
                    {formData.course ? (
                      <span className="selected-value">
                        {(() => {
                          const c = COURSES.find((item) => item.title === formData.course);
                          return c && c.icon ? (
                            <img src={c.icon} alt="logo" className="selected-logo-sm" />
                          ) : null;
                        })()}
                        {formData.course}
                      </span>
                    ) : (
                      <span className="placeholder">Choose your career path</span>
                    )}
                    <ChevronDown
                      size={20}
                      className={`dropdown-arrow ${dropdownOpen ? 'rotate' : ''}`}
                    />
                  </div>

                  {dropdownOpen && (
                    <div className="dropdown-options">
                      {COURSES.map((course) => (
                        <div
                          key={course.id}
                          className={`dropdown-option ${
                            formData.course === course.title ? 'selected' : ''
                          }`}
                          onClick={() => handleSelectCourse(course.title)}
                        >
                          <div className="option-info">
                            {course.icon && (
                              <img
                                src={course.icon}
                                alt={course.title}
                                className="option-logo"
                                loading="lazy"
                              />
                            )}
                            <span>{course.title}</span>
                          </div>
                          {formData.course === course.title && (
                            <Check size={18} className="check-icon" />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <input type="hidden" name="course" value={formData.course} />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Questions / Goals (optional)</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your background and what you want to achieve (optional)"
                ></textarea>
              </div>

              <label className="lead-check lead-consent">
                <input type="checkbox" name="consent" checked={formData.consent} onChange={handleChange} required aria-invalid={!!errors.consent} />
                <span>
                  I agree to be contacted by CodeBoomz by call, SMS, WhatsApp and email about courses. I have read the{' '}
                  <Link to="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</Link>.
                </span>
              </label>
              {errors.consent && <span className="enq-error" role="alert">{errors.consent}</span>}

              <button
                type="submit"
                className="btn btn-primary send-btn"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : 'Schedule Discussion'}{' '}
                <Send size={18} style={{ marginLeft: '6px' }} />
              </button>
              {status === 'error' && (
                <p className="enq-error enq-error-box" role="alert">
                  Couldn't send right now. Please call <a href={`tel:+${PHONE_E164}`}>{PHONE_DISPLAY}</a> or{' '}
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
                </p>
              )}
            </form>
          </div>

          {/* Contact Info Card */}
          <div className="contact-info-card">
            <div className="info-header">
              <h3>Speak to an Expert</h3>
              <p>Directly discuss courses, pricing, and industry-ready training.</p>
            </div>

            <div className="info-list">
              <a href="tel:+918328083619" className="call-action-card" onClick={() => trackPixel('Contact', { method: 'call', placement: 'contact_page' })}>
                <div className="call-icon">
                  <Phone size={24} />
                </div>
                <div className="call-info">
                  <span>Instant Inquiry</span>
                  <h4>+91 832-8083619</h4>
                </div>
              </a>

              <div className="info-item">
                <div className="info-icon">
                  <Mail size={20} />
                </div>
                <div className="info-content">
                  <h4>Email Us</h4>
                  <p><a href="mailto:info@codeboomz.com">info@codeboomz.com</a></p>
                  <p><a href="mailto:admissions@codeboomz.com">admissions@codeboomz.com</a> (admissions)</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={20} />
                </div>
                <div className="info-content">
                  <h4>Location</h4>
                  <p>Survey No.6, MR Prime, 1st floor, BP Raju Marg, Whitefields, Kondapur, Hyderabad, Telangana 500084</p>
                </div>
              </div>
            </div>

            <div className="social-links-section">
              <h4>Connect with us</h4>
              <div className="social-links">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
                  <Twitter size={20} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="map-section" style={{ marginTop: '3rem', borderRadius: '1.5rem', overflow: 'hidden' }}>
          <iframe
            src="https://maps.google.com/maps?q=MR+Prime,+BP+Raju+Marg,+Whitefields,+Kondapur,+Hyderabad,+Telangana+500084&z=16&output=embed"
            width="100%"
            height="400"
            style={{ border: 0, display: 'block' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="CodeBoomz Location"
          ></iframe>
        </div>

        {/* Contact Page FAQs */}
        <div className="faq-section" style={{ marginTop: '4rem' }}>
          <h2 className="section-title text-center">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How do you prepare students for the industry?</h3>
              <p>
                We focus on high-level industry standards training. Our syllabus is designed to
                help you crack technical rounds with confidence by preparing you for real-world
                engineering challenges.
              </p>
            </div>
            <div className="faq-item">
              <h3>What is the mode of training?</h3>
              <p>
                We provide premium online live interactive sessions with mentors from top
                companies, allowing you to learn from the comfort of your home with
                industry-level quality.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do I get a certificate after completion?</h3>
              <p>
                Absolutely! You will receive an industry-recognized certification upon
                successful completion of the course.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can I pay the fees in installments?</h3>
              <p>
                Yes, we adhere to flexible payment options with monthly installment plans
                available for all our major courses.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {status === 'success' && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="success-icon-wrapper">
              <CheckCircle2 size={48} strokeWidth={2} color="var(--primary)" />
            </div>
            <h2 className="modal-title">Success!</h2>
            <p className="modal-text">
              We have received your message. Our team will reach out to you shortly!
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="btn btn-primary send-btn"
            >
              Awesome!
            </button>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
