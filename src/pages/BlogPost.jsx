import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Clock, Home, Link2, Linkedin, MessageCircle, Twitter, ArrowRight, Check, UserRound, Gauge, CalendarDays,
} from 'lucide-react';
import Seo, { SITE_URL, ogImagePath } from '../components/Seo';
import BlogCover from '../components/BlogCover';
import EnquiryForm from '../components/EnquiryForm';
import { PostCard, TrainerCard } from './Blog';
import NotFound from './NotFound';
import { POSTS, getPost, formatPostDate, BLOG_AUTHOR } from '../data/blog';
import { POST_SEO_TITLES } from '../data/seo';
import { getCourseBySlug } from '../data/coursesData';
import { trainerForCourse } from '../data/trainers';
import { FDE_PATH, FDE_SLUG } from '../data/fde';
import { openDemo, useReveal } from '../lib/ui';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function ProgressBar() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = document.getElementById('cb-article');
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(Math.min(100, Math.max(0, total > 0 ? (-r.top / total) * 100 : 100)));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="cb-read-progress" aria-hidden="true"><span style={{ width: `${p}%` }} /></div>;
}

function Share({ post }) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const text = encodeURIComponent(`${post.title} ${url}`);
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  };
  return (
    <div className="cb-share" aria-label="Share this article">
      <span>Share</span>
      <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp"><MessageCircle size={17} /></a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><Linkedin size={17} /></a>
      <a href={`https://twitter.com/intent/tweet?text=${text}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X"><Twitter size={17} /></a>
      <button type="button" onClick={copy} aria-label="Copy link">{copied ? <Check size={17} /> : <Link2 size={17} />}</button>
    </div>
  );
}

// Blocks render in the order they are written in src/data/blog.js, so a
// paragraph placed after a list in the data also appears after it on the page.
const BLOCKS = {
  h: (h) => <h2 id={slugify(h)}>{h}</h2>,
  p: (items) => items.map((t) => <p key={t}>{t}</p>),
  list: (items) => <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>,
  table: (t) => (
    <div className="cb-table-wrap">
      <table>
        <thead><tr>{t.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
        <tbody>{t.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
      </table>
    </div>
  ),
  figure: (f) => (
    <figure className="cb-figure">
      <StepFigure steps={f.steps} loop={f.loop} />
      <figcaption>{f.caption}</figcaption>
    </figure>
  ),
};

function StepFigure({ steps, loop }) {
  return (
    <ol className={`cb-steps ${loop ? 'is-loop' : ''}`}>
      {steps.map(([name, note], i) => (
        <li key={name}><span>{i + 1}</span><strong>{name}</strong><small>{note}</small></li>
      ))}
    </ol>
  );
}

function Section({ s }) {
  return Object.entries(s).map(([k, v]) => <React.Fragment key={k}>{BLOCKS[k]?.(v)}</React.Fragment>);
}

function InlineCta({ course }) {
  const isFde = course?.slug === FDE_SLUG;
  return (
    <aside className="cb-inline-cta">
      <div>
        <strong>{isFde ? 'Want to become a Forward Deployed Engineer?' : `Interested in ${course?.title || 'our courses'}?`}</strong>
        <p>Attend a free live demo class, online or at our Kondapur classroom.</p>
      </div>
      <button type="button" className="cb-btn cb-btn-primary"
        onClick={() => openDemo({ source: 'Blog inline CTA', course: course?.title || '' })}>
        Book Free Demo <ArrowRight size={16} />
      </button>
    </aside>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  useReveal([slug]);
  const [active, setActive] = useState('');

  const headings = post ? post.sections.filter((s) => s.h).map((s) => ({ id: slugify(s.h), text: s.h })) : [];

  useEffect(() => {
    if (!post) return undefined;
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-120px 0px -65% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!post) return <NotFound />;

  const course = getCourseBySlug(post.course);
  const coursePath = course ? (course.slug === FDE_SLUG ? FDE_PATH : course.link) : '/courses';
  const trainer = trainerForCourse(post.course);
  const related = [
    ...POSTS.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3);
  const midpoint = Math.min(3, post.sections.length - 1);
  const url = `${SITE_URL}/blog/${post.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        mainEntityOfPage: url,
        url,
        image: `${SITE_URL}${ogImagePath(`/blog/${post.slug}`)}`,
        author: { '@type': 'Organization', name: BLOG_AUTHOR, url: SITE_URL },
        publisher: { '@type': 'EducationalOrganization', name: 'CodeBoomz', logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Seo title={POST_SEO_TITLES[post.slug] || post.title} description={post.description} path={`/blog/${post.slug}`} type="article" published={post.date} jsonLd={jsonLd} />
      <ProgressBar />
      <main className="cb-page">
        <header className="cb-article-head">
          <div className="cb-container cb-article-head-inner">
            <nav className="cb-crumbs" aria-label="Breadcrumb">
              <Link to="/" aria-label="Home"><Home size={14} /></Link> / <Link to="/blog">Blog</Link> / <span>{post.category}</span>
            </nav>
            <span className="cb-post-cat">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="cb-article-lede">{post.excerpt}</p>
            <div className="cb-article-meta">
              <span className="cb-byline">
                <span className="cb-byline-avatar">CB</span>
                <span><strong>{BLOG_AUTHOR}</strong></span>
              </span>
              <span><CalendarDays size={15} /> {formatPostDate(post.date)}</span>
              <span><Clock size={15} /> {post.readMins} min read</span>
            </div>
          </div>
        </header>

        <div className="cb-container">
          <div className="cb-article-cover"><BlogCover type={post.cover} label={post.title} /></div>
        </div>

        <div className="cb-container cb-article-layout">
          <article id="cb-article" className="cb-prose">
            {post.sections.map((s, i) => (
              <React.Fragment key={s.h || i}>
                <Section s={s} />
                {i === midpoint && <InlineCta course={course} />}
              </React.Fragment>
            ))}

            <div className="cb-article-foot">
              <Share post={post} />
              {course && (
                <Link to={coursePath} className="cb-related-course">
                  <span>Related course</span>
                  <strong>{course.slug === FDE_SLUG ? 'Forward Deployed Engineer' : course.title}</strong>
                  <ArrowRight size={18} />
                </Link>
              )}
            </div>

            <div className="cb-author-box">
              <span className="cb-kicker">{trainer ? 'Meet the course trainer' : 'About the author'}</span>
              {trainer ? <TrainerCard t={trainer} /> : (
                <div className="cb-trainer-card">
                  <div className="cb-trainer-top">
                    <span className="cb-trainer-avatar"><UserRound size={30} /></span>
                    <div><strong>{BLOG_AUTHOR}</strong><span>Trainers and counsellors at CodeBoomz, Kondapur</span></div>
                  </div>
                  <p>We teach live online and classroom batches in AI, full stack, data and cloud, and write these guides from what we see students need.</p>
                </div>
              )}
            </div>
          </article>

          <aside className="cb-article-side">
            <div className="cb-toc">
              <span className="cb-toc-title">On this page</span>
              <ol>
                {headings.map((h) => (
                  <li key={h.id}><a href={`#${h.id}`} className={active === h.id ? 'active' : ''}>{h.text}</a></li>
                ))}
              </ol>
            </div>
            <div className="cb-side-cta">
              <Gauge size={22} />
              <strong>Free FDE Readiness Check</strong>
              <p>12 questions, 3 minutes. See where you stand.</p>
              <Link to="/fde-readiness-check" className="cb-btn cb-btn-primary">Start the check</Link>
            </div>
          </aside>
        </div>

        <section className="cb-section cb-section-soft">
          <div className="cb-container cb-article-form">
            <div>
              <span className="cb-kicker">Talk to a counsellor</span>
              <h2>Get a free demo class and a learning plan</h2>
              <p className="cb-lead">Tell us a little about yourself. A counsellor will call you with the right course, fees and batch timings.</p>
            </div>
            <EnquiryForm idPrefix="blog" source={`Blog: ${post.slug}`} defaultCourse={course?.title || ''} title="" subtitle="" />
          </div>
        </section>

        <section className="cb-section">
          <div className="cb-container">
            <div className="cb-related-head">
              <h2>Keep reading</h2>
              <Link to="/blog" className="cb-link-btn">All articles <ArrowRight size={16} /></Link>
            </div>
            <div className="cb-post-grid">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      </main>
    </>
  );
}
