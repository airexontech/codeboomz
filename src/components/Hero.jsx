import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Laptop, Sparkles } from 'lucide-react';
import EnquiryForm, { FEATURED_SLUGS } from './EnquiryForm';
import { COURSES } from '../data/coursesData';

const featured = FEATURED_SLUGS.map((s) => COURSES.find((c) => c.slug === s)).filter(Boolean);

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-background">
        <div className="code-pattern"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <span className="badge hero-badge">
            <Laptop size={14} /> Online <span aria-hidden="true">&amp;</span>
            <MapPin size={14} /> Classroom in Kondapur, Hyderabad
          </span>
          <h1>
            Become a job-ready <span className="highlight">AI &amp; Software Engineer</span>
          </h1>
          <p>
            Live, mentor-led training with real-world projects. Join online from anywhere, or
            learn in person at our Kondapur classroom.
          </p>

          <div className="hero-featured" aria-label="Popular programs">
            <span className="hero-featured-label">
              <Sparkles size={14} /> Popular programs
            </span>
            <div className="hero-featured-links">
              {featured.map((c) => (
                <Link key={c.slug} to={`/courses/${c.slug}`} className="hero-course-chip">
                  {c.title} <ArrowRight size={14} />
                </Link>
              ))}
            </div>
          </div>

          <div className="hero-buttons">
            <a href="#enquire" className="btn btn-primary hero-enquire-btn">
              Get Course Details <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
            </a>
            <Link to="/courses" className="btn btn-outline">
              All 10 Programs
            </Link>
          </div>
        </div>

        <div className="hero-form" id="enquire">
          <EnquiryForm source="Homepage hero" />
        </div>
      </div>
    </div>
  );
}
