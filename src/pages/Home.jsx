import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import Partners from '../components/Partners';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import {
  TrustStrip, PriorityPrograms, CourseTracks, HowItWorks, LearnYourWay, HOME_FAQ,
} from '../components/HomeSections';
import { SectionHead, FaqList, FinalCta, ReadinessPromo, faqJsonLd } from '../components/Blocks';
import { PostCard } from './Blog';
import { POSTS } from '../data/blog';
import { useReveal } from '../lib/ui';

export default function Home() {
  useReveal();
  return (
    <>
      <Seo
        title="AI Training Institute in Hyderabad | FDE, Python | CodeBoomz"
        description="CodeBoomz, Kondapur, Hyderabad: project-based training in FDE, Python Full Stack with AI & ML, and Generative & Agentic AI. Book a free demo class."
        path="/"
        jsonLd={faqJsonLd(HOME_FAQ)}
      />
      <main className="cb-page">
        <Hero />
        <TrustStrip />
        <PriorityPrograms />
        <CourseTracks />
        <HowItWorks />
        <section className="cb-section">
          <div className="cb-container"><ReadinessPromo /></div>
        </section>
        <Features />
        <LearnYourWay />
        <Partners />
        <Testimonials />
        <section className="cb-section">
          <div className="cb-container">
            <SectionHead eyebrow="Blog" title="Career guides and roadmaps" sub="Free reading to help you plan your next step in tech and AI." />
            <div className="cb-post-grid">{POSTS.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
            <div className="cb-center"><Link to="/blog" className="cb-btn cb-btn-outline">See all articles <ArrowRight size={16} /></Link></div>
          </div>
        </section>
        <section className="cb-section cb-section-soft">
          <div className="cb-container cb-narrow">
            <SectionHead eyebrow="FAQ" title="Questions students ask us" center />
            <FaqList items={HOME_FAQ} />
          </div>
        </section>
        <FinalCta source="Homepage final CTA" />
      </main>
    </>
  );
}
