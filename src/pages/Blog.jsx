import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, ArrowRight, Linkedin, UserRound } from 'lucide-react';
import Seo, { SITE_URL } from '../components/Seo';
import BlogCover from '../components/BlogCover';
import { FinalCta, ReadinessPromo, SectionHead } from '../components/Blocks';
import { POSTS, BLOG_CATEGORIES, formatPostDate } from '../data/blog';
import { TRAINERS } from '../data/trainers';
import { useReveal } from '../lib/ui';

export function PostCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="cb-post-card reveal">
      <div className="cb-post-thumb"><BlogCover type={post.cover} label={post.title} /></div>
      <div className="cb-post-body">
        <span className="cb-post-cat">{post.category}</span>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className="cb-post-meta">{formatPostDate(post.date)} · <Clock size={13} /> {post.readMins} min read</span>
      </div>
    </Link>
  );
}

export function TrainerCard({ t }) {
  return (
    <div className={`cb-trainer-card reveal ${t.sample ? 'is-sample' : ''}`}>
      {t.sample && <span className="cb-sample-tag">Sample · localhost only</span>}
      <div className="cb-trainer-top">
        {t.photo
          ? <img src={t.photo} alt={t.name} width="72" height="72" loading="lazy" />
          : <span className="cb-trainer-avatar"><UserRound size={30} /></span>}
        <div>
          <strong>{t.name}</strong>
          <span>{t.role}</span>
        </div>
      </div>
      <p className="cb-trainer-exp">{t.experience}</p>
      <p>{t.bio}</p>
      <div className="cb-trainer-tags">{t.topics.map((x) => <span key={x}>{x}</span>)}</div>
      {t.linkedin && (
        <a href={t.linkedin} target="_blank" rel="noopener noreferrer" className="cb-link-btn"><Linkedin size={16} /> LinkedIn</a>
      )}
    </div>
  );
}

export default function Blog() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  useReveal([q, cat]);

  const list = useMemo(() => POSTS.filter((p) => {
    const text = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase();
    return (cat === 'All' || p.category === cat) && text.includes(q.trim().toLowerCase());
  }), [q, cat]);

  const filtering = q.trim() || cat !== 'All';
  const [featured, ...rest] = list;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'CodeBoomz Blog',
    url: `${SITE_URL}/blog`,
    blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.date })),
  };

  return (
    <>
      <Seo
        title="Blog: AI, FDE and Tech Career Guides | CodeBoomz"
        description="Practical guides on Forward Deployed Engineering, AI, full stack development, interviews and portfolio projects from the CodeBoomz team."
        path="/blog"
        jsonLd={jsonLd}
      />
      <main className="cb-page">
        <section className="cb-blog-hero">
          <div className="cb-hero-bg" aria-hidden="true" />
          <div className="cb-container cb-blog-hero-inner">
            <span className="cb-kicker">CodeBoomz Blog</span>
            <h1 className="cb-hero-title cb-hero-title-sm">Guides for your <span className="cb-accent">tech and AI career</span></h1>
            <p className="cb-hero-sub">Roadmaps, interview prep, project ideas and honest career advice from the CodeBoomz team.</p>
            <div className="cb-blog-tools">
              <label className="cb-search">
                <Search size={18} />
                <span className="cb-sr">Search articles</span>
                <input type="search" placeholder="Search articles" value={q} onChange={(e) => setQ(e.target.value)} />
              </label>
              <div className="cb-chip-row" role="tablist" aria-label="Categories">
                {['All', ...BLOG_CATEGORIES].map((c) => (
                  <button key={c} type="button" role="tab" aria-selected={cat === c}
                    className={`cb-filter ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="cb-section cb-blog-list">
          <div className="cb-container">
            {!list.length && <p className="cb-empty">No articles match that search. Try another word or category.</p>}

            {featured && !filtering && (
              <Link to={`/blog/${featured.slug}`} className="cb-post-featured reveal">
                <div className="cb-post-featured-img"><BlogCover type={featured.cover} label={featured.title} /></div>
                <div className="cb-post-featured-body">
                  <span className="cb-flag">Featured · {featured.category}</span>
                  <h2>{featured.title}</h2>
                  <p>{featured.excerpt}</p>
                  <span className="cb-post-meta">{formatPostDate(featured.date)} · <Clock size={13} /> {featured.readMins} min read</span>
                  <span className="cb-read-more">Read article <ArrowRight size={16} /></span>
                </div>
              </Link>
            )}

            <div className="cb-post-grid">
              {(filtering ? list : rest).map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>

        {TRAINERS.length > 0 && (
          <section className="cb-section cb-section-soft">
            <div className="cb-container">
              <SectionHead eyebrow="Our trainers" title="Meet the trainers"
                sub="The people who teach these skills in our live online and classroom batches." />
              <div className="cb-trainer-grid">
                {TRAINERS.map((t) => <TrainerCard key={t.id} t={t} />)}
              </div>
            </div>
          </section>
        )}

        <section className="cb-section">
          <div className="cb-container"><ReadinessPromo /></div>
        </section>
        <FinalCta source="Blog index CTA" />
      </main>
    </>
  );
}
