import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Laptop, Clock, CalendarCheck, IndianRupee, TrendingUp, CheckCircle2, ChevronDown,
  Briefcase, Factory, FolderGit2, GraduationCap, Code2, Headphones, Gauge, Home,
} from 'lucide-react';
import Seo, { SITE_URL } from '../components/Seo';
import EnquiryForm from '../components/EnquiryForm';
import { SectionHead, FaqList, FinalCta, RoleDiagram, ReadinessPromo } from '../components/Blocks';
import { getCourseBySlug } from '../data/coursesData';
import {
  FDE_SLUG, FDE_PATH, FDE_BATCH, FDE_DEMAND, FDE_AUDIENCE, FDE_PREREQS, FDE_CAREERS,
  FDE_INDUSTRIES, FDE_FAQ, upcomingBatchLabel,
} from '../data/fde';
import { openDemo, useReveal } from '../lib/ui';

const fde = getCourseBySlug(FDE_SLUG);
const audienceIcons = [<GraduationCap size={22} key="g" />, <Code2 size={22} key="c" />, <Headphones size={22} key="h" />];

function Curriculum() {
  const [open, setOpen] = useState(0);
  return (
    <div className="cb-modules reveal">
      {fde.syllabus.map((m, i) => {
        const isOpen = open === i;
        const [phase, ...rest] = m.title.split(':');
        return (
          <div key={m.title} className={`cb-module ${isOpen ? 'open' : ''}`}>
            <button type="button" className="cb-module-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span className="cb-module-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="cb-module-title">
                <small>{phase}</small>
                {rest.join(':').trim() || m.title}
              </span>
              <ChevronDown size={20} />
            </button>
            <div className="cb-module-body" hidden={!isOpen}>
              <ul>{m.content.map((c) => <li key={c}><CheckCircle2 size={16} /> {c}</li>)}</ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function FdeCourse() {
  useReveal();
  const batch = upcomingBatchLabel();
  const title = 'Forward Deployed Engineer Course in Hyderabad';

  const facts = [
    { icon: <Laptop size={18} />, label: 'Mode', value: FDE_BATCH.mode },
    FDE_BATCH.duration && { icon: <Clock size={18} />, label: 'Duration', value: FDE_BATCH.duration },
    FDE_BATCH.fee && { icon: <IndianRupee size={18} />, label: 'Fee', value: FDE_BATCH.emi ? `${FDE_BATCH.fee} · EMI ${FDE_BATCH.emi}` : FDE_BATCH.fee },
    batch && { icon: <CalendarCheck size={18} />, label: 'Next batch', value: batch },
  ].filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        name: 'Forward Deployed Engineer',
        description: fde.description,
        url: `${SITE_URL}${FDE_PATH}`,
        provider: { '@type': 'EducationalOrganization', name: 'CodeBoomz', url: SITE_URL },
        hasCourseInstance: [
          { '@type': 'CourseInstance', courseMode: 'Online', location: { '@type': 'VirtualLocation', url: `${SITE_URL}${FDE_PATH}` } },
          {
            '@type': 'CourseInstance', courseMode: 'Onsite',
            location: { '@type': 'Place', name: 'CodeBoomz, Kondapur', address: 'Survey No.6, MR Prime, 1st floor, BP Raju Marg, Whitefields, Kondapur, Hyderabad, Telangana 500084' },
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Courses', item: `${SITE_URL}/courses` },
          { '@type': 'ListItem', position: 3, name: 'Forward Deployed Engineer', item: `${SITE_URL}${FDE_PATH}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FDE_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <>
      <Seo
        title="Forward Deployed Engineer Course Hyderabad | CodeBoomz"
        description="Live Forward Deployed Engineer course with real client-style AI projects and mentors. Online or in our Kondapur classroom. Book a free demo."
        path={FDE_PATH}
        jsonLd={jsonLd}
      />
      <main className="cb-page">
        {/* 1. Hero */}
        <section className="cb-hero cb-hero-course">
          <div className="cb-hero-bg" aria-hidden="true" />
          <div className="cb-container cb-hero-grid">
            <div className="cb-hero-copy">
              <nav className="cb-crumbs" aria-label="Breadcrumb">
                <Link to="/" aria-label="Home"><Home size={14} /></Link> / <Link to="/courses">Courses</Link> / <span>Forward Deployed Engineer</span>
              </nav>
              <span className="cb-flag">Flagship program</span>
              <h1 className="cb-hero-title cb-hero-title-sm">
                Forward Deployed Engineer Course in Hyderabad <span className="cb-accent">(Live Online + Classroom)</span>
              </h1>
              <p className="cb-hero-sub">
                Learn to take AI from a demo to production inside a customer's business: understand
                the problem, build the solution, and deploy it.
              </p>
              <ul className="cb-course-facts">
                {facts.map((f) => (
                  <li key={f.label}>{f.icon}<span><em>{f.label}</em>{f.value}</span></li>
                ))}
                {!FDE_BATCH.fee && (
                  <li><IndianRupee size={18} /><span><em>Fee and next batch</em>Shared on your free demo call</span></li>
                )}
              </ul>
              <div className="cb-hero-actions">
                <a href="#fde-enquire" className="cb-btn cb-btn-primary cb-btn-lg cb-only-mobile-flex">
                  Book Free Demo <ArrowRight size={18} />
                </a>
                <Link to="/fde-readiness-check" className="cb-btn cb-btn-outline cb-btn-lg">
                  <Gauge size={18} /> Check your FDE readiness
                </Link>
              </div>
            </div>
            <div className="cb-hero-form" id="fde-enquire">
              <EnquiryForm source="FDE page hero" idPrefix="fde" defaultCourse={fde.title}
                title="Book a free FDE demo class" />
            </div>
          </div>
        </section>

        {/* 2. The role */}
        <section className="cb-section">
          <div className="cb-container">
            <SectionHead eyebrow="The role in plain words" title="Half engineer, half consultant"
              sub="A Forward Deployed Engineer works with the customer, understands their real problem, and builds and ships the AI solution inside their systems." />
            <RoleDiagram />
          </div>
        </section>

        {/* 3. Why now */}
        <section className="cb-section cb-section-soft">
          <div className="cb-container cb-why-now">
            <div className="cb-stat-card cb-stat-big reveal">
              <TrendingUp size={28} />
              <strong>{FDE_DEMAND.stat}</strong>
              <p>{FDE_DEMAND.label}</p>
              <small>Source: {FDE_DEMAND.source}</small>
            </div>
            <div className="reveal">
              <span className="cb-kicker">Why now</span>
              <h2>Every company is trying AI. Few can ship it.</h2>
              <p className="cb-lead">
                Businesses have pilots and demos, but need engineers who can connect AI to their real
                data and systems, make it reliable, and support it in production. Roles are opening in
                Hyderabad, Bengaluru, Chennai, Delhi and Mumbai.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Who it is for */}
        <section className="cb-section">
          <div className="cb-container">
            <SectionHead eyebrow="Who it is for" title="Built for three kinds of learners" />
            <div className="cb-cards-3">
              {FDE_AUDIENCE.map((a, i) => (
                <div key={a.title} className="cb-card reveal">
                  <span className="cb-mode-icon">{audienceIcons[i]}</span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              ))}
            </div>
            <p className="cb-prereq reveal"><strong>Prerequisites:</strong> {FDE_PREREQS}</p>
          </div>
        </section>

        {/* 5. Workflow + curriculum */}
        <section className="cb-section cb-section-soft">
          <div className="cb-container">
            <SectionHead eyebrow="How an FDE works" title="The 7-step workflow you will practise" />
            <ol className="cb-workflow reveal">
              {fde.workflowSteps.map((s) => (
                <li key={s.step}><span>{s.step}</span><strong>{s.title}</strong><p>{s.description}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="cb-section">
          <div className="cb-container cb-narrow">
            <SectionHead eyebrow="Curriculum" title="What you will learn, module by module" center />
            <Curriculum />
          </div>
        </section>

        {/* 6. Projects */}
        <section className="cb-section cb-section-soft">
          <div className="cb-container">
            <SectionHead eyebrow="Projects" title="Client-style projects for your portfolio" />
            <div className="cb-cards-3">
              {fde.projects.map((p, i) => (
                <div key={p} className="cb-card cb-project reveal">
                  <span className="cb-project-num">Project {String(i + 1).padStart(2, '0')}</span>
                  <FolderGit2 size={24} />
                  <h3>{p}</h3>
                </div>
              ))}
            </div>
            <div className="cb-tech-row reveal">
              {fde.technologies.map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
        </section>

        {/* 9. Careers */}
        <section className="cb-section">
          <div className="cb-container cb-careers">
            <div className="reveal">
              <span className="cb-kicker">Careers</span>
              <h2>Roles this course prepares you for</h2>
              <ul className="cb-pill-list">
                {FDE_CAREERS.map((r) => <li key={r}><Briefcase size={15} /> {r}</li>)}
              </ul>
            </div>
            <div className="reveal">
              <span className="cb-kicker">Industries</span>
              <h2>Where FDEs work</h2>
              <ul className="cb-pill-list">
                {FDE_INDUSTRIES.map((r) => <li key={r}><Factory size={15} /> {r}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* 10. Fees and batches */}
        <section className="cb-section cb-section-soft">
          <div className="cb-container">
            <div className="cb-fee-card reveal">
              <div>
                <span className="cb-kicker">Fees and batches</span>
                {FDE_BATCH.fee ? (
                  <>
                    <h2>{FDE_BATCH.fee}</h2>
                    {FDE_BATCH.emi && <p className="cb-lead">or EMI from {FDE_BATCH.emi}</p>}
                  </>
                ) : (
                  <h2>Get the fee, EMI options and next batch date</h2>
                )}
                <p>
                  {batch ? <>Next batch starts <strong>{batch}</strong>. </> : null}
                  Talk to a counsellor to get the current fee, EMI options and batch timings for online
                  and classroom batches. See our <Link to="/refund-policy">refund policy</Link>.
                </p>
              </div>
              <button type="button" className="cb-btn cb-btn-primary cb-btn-lg"
                onClick={() => openDemo({ source: 'FDE page fees', course: fde.title })}>
                Book Free Demo <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>

        <section className="cb-section">
          <div className="cb-container"><ReadinessPromo /></div>
        </section>

        {/* 12. FAQ */}
        <section className="cb-section cb-section-soft">
          <div className="cb-container cb-narrow">
            <SectionHead eyebrow="FAQ" title="Forward Deployed Engineer course: your questions" center />
            <FaqList items={FDE_FAQ} />
          </div>
        </section>

        {/* 13. Final CTA */}
        <FinalCta title="Start your Forward Deployed Engineer journey"
          sub="Book a free demo class. Our counsellor will call you with the fee, EMI options and next batch date."
          source="FDE page final CTA" course={fde.title} />
      </main>
    </>
  );
}
