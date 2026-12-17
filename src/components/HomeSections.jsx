import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Users, BookOpen, GraduationCap, MapPin, Laptop, Building, MessagesSquare,
  FolderGit2, CalendarCheck, PhoneCall, Rocket, Award, TrendingUp, Layers,
} from 'lucide-react';
import { COURSES, CATEGORIES } from '../data/coursesData';
import { FDE_PATH, FDE_SLUG } from '../data/fde';
import { LANDING, MODE } from '../data/landing';
import { openDemo } from '../lib/ui';
import { SectionHead } from './Blocks';

export function TrustStrip() {
  const items = [
    { icon: <Users size={22} />, value: '1500+', label: 'Students trained' },
    { icon: <BookOpen size={22} />, value: '10', label: 'Career programs' },
    { icon: <GraduationCap size={22} />, value: '10+', label: 'Expert mentors' },
    { icon: <MapPin size={22} />, value: 'Online + Kondapur', label: 'Learn your way' },
  ];
  return (
    <section className="cb-trust">
      <div className="cb-container cb-trust-grid">
        {items.map((it) => (
          <div key={it.label} className="cb-trust-item reveal">
            <span className="cb-trust-icon">{it.icon}</span>
            <div>
              <strong>{it.value}</strong>
              <span>{it.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** The three priority programs, FDE first. Each card opens the course page. */
export function PriorityPrograms() {
  return (
    <section className="cb-section" id="programs">
      <div className="cb-container">
        <SectionHead eyebrow="Career programs" title="Choose Your Career Program"
          sub="Three programs, each built around projects you can show to an employer." center />
        <div className="hm-programs">
          {LANDING.map((c) => (
            <article key={c.key} className="hm-program reveal">
              <div className="hm-tag-row">
                {c.card.tag && <span className={`hm-tag ${c.key === 'fde' ? 'hot' : ''}`}>{c.card.tag}</span>}
              </div>
              <h3>{c.name}</h3>
              <p>{c.card.summary}</p>
              <dl>
                {c.facts.duration && <div><dt>Duration</dt><dd>{c.facts.duration}</dd></div>}
                <div><dt>Mode</dt><dd>{MODE}</dd></div>
                {c.facts.nextBatch && <div><dt>Next batch</dt><dd>{c.facts.nextBatch}</dd></div>}
              </dl>
              <Link to={`/courses/${c.courseSlug}`} className="cb-btn cb-btn-primary">{c.card.button} <ArrowRight size={17} /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const trackIcons = {
  'software-development': <Layers size={20} />,
  'ai-machine-learning': <Rocket size={20} />,
  'data-analytics': <TrendingUp size={20} />,
  'cloud-devops': <Building size={20} />,
  'cybersecurity-quality': <Award size={20} />,
};

export function CourseTracks() {
  return (
    <section className="cb-section">
      <div className="cb-container">
        <SectionHead eyebrow="Programs" title="Choose your career track"
          sub="Ten job-focused programs in five tracks. Every program has live classes, real projects and mentor support." />
        <div className="cb-tracks">
          {CATEGORIES.map((cat) => {
            const list = COURSES.filter((c) => c.categoryId === cat.id);
            if (!list.length) return null;
            return (
              <div key={cat.id} className="cb-track reveal">
                <div className="cb-track-head">
                  <span className="cb-track-icon">{trackIcons[cat.id]}</span>
                  <h3>{cat.name}</h3>
                </div>
                <div className="cb-track-list">
                  {list.map((c) => (
                    <div key={c.slug} className={`cb-course-row ${c.slug === FDE_SLUG ? 'is-flagship' : ''}`}>
                      <Link to={c.slug === FDE_SLUG ? FDE_PATH : c.link} className="cb-course-row-main">
                        <strong>{c.slug === FDE_SLUG ? 'Forward Deployed Engineer' : c.title}</strong>
                        <span>{(c.technologies || []).slice(0, 4).join(' · ')}</span>
                      </Link>
                      <button type="button" className="cb-link-btn"
                        onClick={() => openDemo({ source: `Homepage track: ${c.title}`, course: c.title })}>
                        Enquire
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div className="cb-center reveal">
          <Link to="/courses" className="cb-btn cb-btn-outline">Compare all programs <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { icon: <CalendarCheck size={22} />, title: 'Book a free demo', text: 'Attend a live class and see how we teach before you decide.' },
    { icon: <PhoneCall size={22} />, title: 'Talk to a counsellor', text: 'We understand your background and suggest the right program and batch.' },
    { icon: <Users size={22} />, title: 'Join your batch', text: 'Learn live online or in our Kondapur classroom, with mentors by your side.' },
    { icon: <FolderGit2 size={22} />, title: 'Build and get certified', text: 'Finish real projects for your portfolio and earn your course certificate.' },
  ];
  return (
    <section className="cb-section cb-section-soft">
      <div className="cb-container">
        <SectionHead eyebrow="How it works" title="From first call to your first project" center />
        <ol className="cb-steps">
          {steps.map((s, i) => (
            <li key={s.title} className="cb-step reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="cb-step-num">{i + 1}</span>
              <span className="cb-step-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function LearnYourWay() {
  const modes = [
    { icon: <Laptop size={24} />, title: 'Live online classes', text: 'Join interactive live sessions from anywhere in India and ask questions in real time.' },
    { icon: <MapPin size={24} />, title: 'Classroom in Kondapur', text: 'Learn in person at our Kondapur, Hyderabad centre, close to Gachibowli, Madhapur and HITEC City.' },
    { icon: <MessagesSquare size={24} />, title: 'Mentor doubt support', text: 'Get your doubts cleared by mentors while you work on assignments and projects.' },
    { icon: <FolderGit2 size={24} />, title: 'Project portfolio', text: 'Every program ends with real projects you can show recruiters on GitHub and LinkedIn.' },
  ];
  return (
    <section className="cb-section">
      <div className="cb-container">
        <SectionHead eyebrow="Learn your way" title="Online or in the classroom. Your choice." />
        <div className="cb-modes-grid">
          {modes.map((m) => (
            <div key={m.title} className="cb-mode-card reveal">
              <span className="cb-mode-icon">{m.icon}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const HOME_FAQ = [
  { q: 'Are classes online or offline?', a: 'Both. You can join live online classes from anywhere, or learn in person at our classroom in Kondapur, Hyderabad.' },
  { q: 'Which course should I choose?', a: 'If you want to build and deploy AI for businesses, start with Forward Deployed Engineer. If you are new to coding, a full stack program is a strong first step. Book a free demo and a counsellor will help you choose.' },
  { q: 'Do I need a coding background?', a: 'Not for every program. Some programs start from the basics; advanced ones like Forward Deployed Engineer need basic Python. The counsellor will check this with you.' },
  { q: 'How much do the courses cost?', a: 'Fees depend on the program and mode. Our counsellor shares the current fee, EMI options and batch dates on your demo call.' },
  { q: 'Will I work on real projects?', a: 'Yes. Every program includes hands-on projects that you can add to your GitHub and resume.' },
  { q: 'Do I get a certificate?', a: 'Yes. You receive a CodeBoomz certificate after completing your program and its projects.' },
  { q: 'Can I attend a demo class first?', a: 'Yes. Book a free demo class from any page and we will call you to fix a time.' },
  { q: 'Where is CodeBoomz located?', a: 'Survey No.6, MR Prime, 1st floor, BP Raju Marg, Whitefields, Kondapur, Hyderabad, Telangana 500084.' },
];
