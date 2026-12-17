import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import LeadForm from './LeadForm';

const POINTS = [
  'Project-based training, not slides',
  'Three focused programs: FDE, Python Full Stack with AI & ML, Generative AI & Agentic AI',
  'Free demo class before you decide',
  'Classroom in Kondapur, Hyderabad, or online',
];

export default function Hero() {
  const [lead, setLead] = useState(null);
  return (
    <section className="cb-hero">
      <div className="cb-hero-bg" aria-hidden="true" />
      <div className="cb-container cb-hero-grid">
        <div className="cb-hero-copy">
          <h1 className="hm-h1">
            AI and Software Training Institute in Hyderabad:{' '}
            <span>Learn Forward Deployed Engineering, Python Full Stack and Generative AI</span>
          </h1>
          <p className="cb-hero-sub">
            CodeBoomz in Kondapur, Hyderabad, trains graduates, freshers and working professionals in three
            career programs: Forward Deployed Engineer (FDE), Python Full Stack with AI &amp; ML, and
            Generative AI &amp; Agentic AI. Learn with live projects, a working trainer and a clear
            syllabus, in classroom or online batches.
          </p>
          <ul className="cb-ticks">{POINTS.map((p) => <li key={p}><CheckCircle2 size={20} /> {p}</li>)}</ul>
          <div className="cb-hero-actions">
            <a href="#book" className="cb-btn cb-btn-primary cb-btn-lg">Book a Free Demo Class</a>
            <a href="#programs" className="cb-btn cb-btn-outline cb-btn-lg">View Courses</a>
          </div>
        </div>
        <div className="cb-hero-form" id="book">
          <LeadForm idPrefix="home" source="Homepage hero" tone="primary" lead={lead} onDone={setLead} />
        </div>
      </div>
    </section>
  );
}
