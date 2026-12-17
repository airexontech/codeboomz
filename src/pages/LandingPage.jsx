import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Briefcase, CalendarCheck, CheckCircle2, ChevronDown, Download, Laptop, MapPin, MessageCircle, Phone, Users, X,
} from 'lucide-react';
import Seo, { SITE_URL } from '../components/Seo';
import Logo from '../components/Logo';
import LeadForm from '../components/LeadForm';
import { SectionHead, FaqList, RoleDiagram } from '../components/Blocks';
import { LANDING, MODE, landingPath, syllabusPdf } from '../data/landing';
import NotFound from './NotFound';
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_E164, trackPixel, whatsappUrl } from '../lib/leads';
import { trackAnalytics } from '../lib/analytics';
import { visitSummary } from '../lib/journey';
import { useReveal } from '../lib/ui';

const call = (placement) => ({
  href: `tel:+${PHONE_E164}`,
  onClick: () => trackPixel('Contact', { method: 'call', placement }),
});
const whatsapp = (course, placement) => ({
  href: whatsappUrl(`Hi CodeBoomz! I want to know more about the ${course.name} course.`),
  target: '_blank',
  rel: 'noopener noreferrer',
  onClick: () => trackPixel('Contact', { method: 'whatsapp', placement }),
});

function Syllabus({ modules }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="cb-modules reveal">
      {modules.map(([title, topics], i) => (
        <div key={title} className={`cb-module ${open === i ? 'open' : ''}`}>
          <button type="button" className="cb-module-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span className="cb-module-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="cb-module-title">{title}</span>
            <ChevronDown size={20} />
          </button>
          <div className="cb-module-body" hidden={open !== i}>
            <ul>{topics.map((t) => <li key={t}><CheckCircle2 size={16} /> {t}</li>)}</ul>
          </div>
        </div>
      ))}
    </div>
  );
}

const Ticks = ({ items, className = 'cb-ticks' }) => (
  <ul className={className}>{items.map((t) => <li key={t}><CheckCircle2 size={20} /> {t}</li>)}</ul>
);

/** One template for every Google Ads landing page. Content: src/data/landing.js. */
export default function LandingPage({ course }) {
  useReveal([course.key]);
  const [lead, setLead] = useState(null);
  const [fromSite, setFromSite] = useState(false);
  const dialog = useRef(null);
  const { facts } = course;
  const path = landingPath(course);

  // Ad visitors get no way out of the page. People who came from another page of
  // this site can go back through the logo.
  useEffect(() => { setFromSite(visitSummary().pageCount > 1); }, []);

  const toForm = (e) => {
    e.preventDefault();
    const box = document.getElementById('book');
    box.scrollIntoView({ block: 'center' });
    box.querySelector('input')?.focus({ preventScroll: true });
  };

  const answered = course.faq.map((f) => ({ ...f, a: f.a || facts[f.fact] }));
  const faq = answered.filter((f) => f.a);

  const details = [
    ['Duration and hours', facts.duration],
    ['Mode', MODE],
    ['Next batch and timings', facts.nextBatch],
    ['Fee, EMI and offers', facts.fee],
    ['Certificate', facts.certificate],
    ['Trainer', facts.trainer && `${facts.trainer.name}, ${facts.trainer.experience}`],
  ].filter(([, v]) => v);

  const syllabusButton = (className) => (lead ? (
    <a href={syllabusPdf(course)} target="_blank" rel="noopener" className={className}
      onClick={() => trackAnalytics('syllabus_download', { course: course.key })}>
      <Download size={18} /> Download full syllabus
    </a>
  ) : (
    <button type="button" className={className} onClick={() => dialog.current.showModal()}>
      <Download size={18} /> Download full syllabus
    </button>
  ));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        name: course.name,
        description: course.seoDescription,
        url: `${SITE_URL}${path}`,
        provider: { '@type': 'EducationalOrganization', '@id': `${SITE_URL}/#organization`, name: 'CodeBoomz', url: SITE_URL },
      },
      { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };

  return (
    <div className="cb-page lp">
      {/* Ad pages stay out of Google search: the course pages are the ones that rank. */}
      <Seo title={course.seoTitle} description={course.seoDescription} path={path} jsonLd={jsonLd} noindex />

      <header className="lp-header">
        <div className="cb-container lp-header-inner">
          {fromSite
            ? <Link to="/" className="cb-logo" aria-label="CodeBoomz home"><Logo /></Link>
            : <span className="cb-logo"><Logo /></span>}
          <a {...call('landing_header')} className="lp-phone"><Phone size={17} /> {PHONE_DISPLAY}</a>
          <a {...whatsapp(course, 'landing_header')} className="cb-btn cb-btn-wa lp-wa"><MessageCircle size={17} /> WhatsApp</a>
          <a href="#book" onClick={toForm} className="cb-btn cb-btn-orange">Book a Free Demo</a>
        </div>
      </header>

      <main>
        <section className="cb-hero lp-hero">
          <div className="cb-hero-bg" aria-hidden="true" />
          <div className="cb-container lp-hero-grid">
            <div className="lp-hero-head">
              <h1>{course.h1}</h1>
              <p>{course.sub}</p>
            </div>
            <div className="lp-hero-form" id="book">
              <LeadForm course={course} idPrefix="hero" source={`Landing page: ${course.name}`} lead={lead} onDone={setLead} />
            </div>
            <div className="lp-hero-points">
              <Ticks items={course.points} />
              {syllabusButton('cb-link-btn lp-syllabus-link')}
            </div>
          </div>
        </section>

        <section className="lp-trust" aria-label="Key facts">
          <div className="cb-container">
            <ul>
              <li><MapPin size={20} /> Kondapur, Hyderabad</li>
              <li><Laptop size={20} /> {MODE}</li>
              {facts.batchSize && <li><Users size={20} /> {facts.batchSize}</li>}
              <li><CalendarCheck size={20} /> Free demo class first</li>
            </ul>
          </div>
        </section>

        <section className="cb-section">
          <div className="cb-container cb-narrow reveal">
            <h2>{course.about.title}</h2>
            <p className="cb-lead">{course.about.text}</p>
            {course.demand?.sourceUrl && (
              <p className="cb-prereq"><a href={course.demand.sourceUrl} target="_blank" rel="noopener noreferrer">{course.demand.text}</a></p>
            )}
          </div>
          {course.showRole && <div className="cb-container lp-role"><RoleDiagram /></div>}
        </section>

        <section className="cb-section cb-section-soft">
          <div className="cb-container">
            <SectionHead title="What You Will Be Able to Do" />
            <Ticks items={course.outcomes} className="cb-ticks lp-outcomes" />
          </div>
        </section>

        <section className="cb-section" id="syllabus">
          <div className="cb-container cb-narrow">
            <SectionHead title="Syllabus" sub={`${course.modules.length} modules. Open a module to see its topics.`} />
            <Syllabus modules={course.modules} />
            <div className="cb-center">{syllabusButton('cb-btn cb-btn-outline cb-btn-lg')}</div>
          </div>
        </section>

        <section className="cb-section cb-section-soft">
          <div className="cb-container">
            <SectionHead title="Tools You Will Use" />
            <div className="cb-tech-row lp-tools reveal">{course.tools.map((t) => <span key={t}>{t}</span>)}</div>
            <div className="lp-gap"><SectionHead title="Projects You Will Build" /></div>
            <div className="cb-cards-3">
              {course.projects.map(([name, text, skills]) => (
                <article key={name} className="cb-card lp-project reveal">
                  <h3>{name}</h3><p>{text}</p><small>{skills}</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cb-section">
          <div className="cb-container lp-two">
            <div className="reveal"><h2>Who This Is For</h2><Ticks items={course.audience} /></div>
            <div className="reveal"><h2>Before You Join</h2><Ticks items={course.prerequisites} /></div>
          </div>
        </section>

        {facts.trainer && (
          <section className="cb-section cb-section-soft">
            <div className="cb-container cb-narrow">
              <SectionHead title="Your Trainer" />
              <div className="cb-card lp-trainer reveal">
                {(
                  <>
                    <img src={facts.trainer.photo} alt={facts.trainer.name} width="96" height="96" loading="lazy" />
                    <div>
                      <h3>{facts.trainer.name}</h3><p>{facts.trainer.experience}</p>
                      {facts.trainer.video && <a className="cb-link-btn" href={facts.trainer.video} target="_blank" rel="noopener noreferrer">Watch the intro video</a>}
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>
        )}

        <section className="cb-section">
          <div className="cb-container cb-narrow">
            <SectionHead title="Course Details" />
            <dl className="lp-details reveal">
              {details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            {(!facts.fee || !facts.nextBatch) && (
              <p className="cb-lead">Our team will share the current fee, batch dates and timings when they call you.</p>
            )}
          </div>
        </section>

        <section className="cb-section cb-section-soft">
          <div className="cb-container cb-narrow">
            <SectionHead title="Roles This Course Prepares You to Apply For" />
            <ul className="cb-pill-list reveal">{course.roles.map((r) => <li key={r}><Briefcase size={15} /> {r}</li>)}</ul>
            <p className="cb-lead">Outcomes depend on your skills, projects and employer needs. CodeBoomz does not promise a job.</p>
          </div>
        </section>

        <section className="cb-section">
          <div className="cb-container cb-narrow">
            <SectionHead title="Frequently Asked Questions" />
            <FaqList items={faq} startClosed />
          </div>
        </section>

        <section className="cb-section lp-final">
          <div className="cb-container lp-final-grid">
            <div>
              <h2>Book Your Free Demo Class</h2>
              <p>See how the classes work and ask your questions before you decide.</p>
              <a {...call('landing_final')} className="cb-btn cb-btn-white cb-btn-lg"><Phone size={18} /> {PHONE_DISPLAY}</a>
              <a {...whatsapp(course, 'landing_final')} className="cb-btn cb-btn-wa cb-btn-lg"><MessageCircle size={18} /> WhatsApp</a>
            </div>
            <LeadForm course={course} idPrefix="final" source={`Landing page, bottom form: ${course.name}`}
              title="Tell us where to call you" lead={lead} onDone={setLead} />
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="cb-container">
          <p>{ADDRESS}</p>
          <p><a {...call('landing_footer')}>{PHONE_DISPLAY}</a> · <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p>
            <Link to="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</Link> ·{' '}
            <Link to="/terms" target="_blank" rel="noopener">Terms</Link>
          </p>
        </div>
      </footer>

      <nav className="lp-bar" aria-label="Quick contact">
        <a {...call('landing_bar')} className="lp-bar-call"><Phone size={18} /> Call</a>
        <a {...whatsapp(course, 'landing_bar')} className="lp-bar-wa"><MessageCircle size={18} /> WhatsApp</a>
        <a href="#book" onClick={toForm} className="lp-bar-book">Book Demo</a>
      </nav>

      <dialog ref={dialog} className="lp-dialog" aria-label="Get the syllabus"
        onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
        <button type="button" className="cb-modal-close" onClick={() => dialog.current.close()} aria-label="Close"><X size={22} /></button>
        <LeadForm course={course} syllabus idPrefix="syllabus" title="Get the full syllabus"
          source={`Landing page, syllabus form: ${course.name}`} lead={lead} onDone={setLead} />
      </dialog>

    </div>
  );
}

/** /lp/:slug */
export function LandingRoute() {
  const { slug } = useParams();
  const course = LANDING.find((c) => c.slug === slug);
  return course ? <LandingPage key={course.key} course={course} /> : <NotFound />;
}
