import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Gauge, RotateCcw, Timer, ListChecks, BarChart3 } from 'lucide-react';
import Seo from '../components/Seo';
import EnquiryForm from '../components/EnquiryForm';
import {
  READINESS_QUESTIONS as QUESTIONS, READINESS_AREAS as AREAS, READINESS_LEVELS as LEVELS,
  FDE_PATH, FDE_COURSE_TITLE,
} from '../data/fde';
import { trackPixel } from '../lib/leads';

const MAX = QUESTIONS.length * 3;

function score(answers) {
  const total = answers.reduce((s, a) => s + (a ?? 0), 0);
  const byArea = Object.keys(AREAS).map((key) => {
    const idx = QUESTIONS.map((q, i) => (q.area === key ? i : -1)).filter((i) => i >= 0);
    const got = idx.reduce((s, i) => s + (answers[i] ?? 0), 0);
    return { key, label: AREAS[key], pct: Math.round((got / (idx.length * 3)) * 100) };
  });
  const level = [...LEVELS].reverse().find((l) => total >= l.min);
  return { total, pct: Math.round((total / MAX) * 100), byArea, level };
}

export default function ReadinessCheck() {
  const [step, setStep] = useState(-1); // -1 intro, 0..n-1 questions, n result
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));
  const done = step >= QUESTIONS.length;
  const result = useMemo(() => (done ? score(answers) : null), [done, answers]);

  useEffect(() => { if (step >= 0) window.scrollTo({ top: 0, behavior: 'smooth' }); }, [step]);

  const choose = (value) => {
    const next = [...answers];
    next[step] = value;
    setAnswers(next);
    setTimeout(() => {
      setStep((s) => s + 1);
      if (step + 1 === QUESTIONS.length) trackPixel('ViewContent', { content_name: 'FDE Readiness Check result' });
    }, 180);
  };

  const restart = () => { setAnswers(Array(QUESTIONS.length).fill(null)); setStep(0); };

  return (
    <>
      <Seo
        title="Free FDE Readiness Check (3 minutes) | CodeBoomz"
        description="Are you ready to become a Forward Deployed Engineer? Answer 12 quick questions and see your score in Python, APIs, AI, deployment and client skills."
        path="/fde-readiness-check"
      />
      <main className="cb-page">
        <section className="cb-quiz-section">
          <div className="cb-hero-bg" aria-hidden="true" />
          <div className="cb-container cb-quiz-wrap">
            {step === -1 && (
              <div className="cb-quiz-intro">
                <span className="cb-flag">Free assessment</span>
                <h1 className="cb-hero-title cb-hero-title-sm">
                  FDE Readiness Check: <span className="cb-accent">are you ready to become a Forward Deployed Engineer?</span>
                </h1>
                <p className="cb-hero-sub">
                  Answer 12 quick questions about your skills and experience. You get your score straight
                  away, with a breakdown across 5 areas and what to learn next. No sign-up needed.
                </p>
                <ul className="cb-quiz-meta">
                  <li><Timer size={18} /> About 3 minutes</li>
                  <li><ListChecks size={18} /> 12 questions</li>
                  <li><BarChart3 size={18} /> Instant score by skill area</li>
                </ul>
                <button type="button" className="cb-btn cb-btn-primary cb-btn-lg" onClick={() => setStep(0)}>
                  Start the check <ArrowRight size={18} />
                </button>
              </div>
            )}

            {step >= 0 && !done && (
              <div className="cb-quiz-card" key={step}>
                <div className="cb-quiz-top">
                  <span>Question {step + 1} of {QUESTIONS.length}</span>
                  <span className="cb-quiz-area">{AREAS[QUESTIONS[step].area]}</span>
                </div>
                <div className="cb-progress" role="progressbar" aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={step}>
                  <span style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
                </div>
                <h2 className="cb-quiz-q">{QUESTIONS[step].q}</h2>
                <div className="cb-quiz-options">
                  {QUESTIONS[step].options.map(([label, value], i) => (
                    <button key={label} type="button"
                      className={`cb-quiz-option ${answers[step] === value ? 'selected' : ''}`}
                      onClick={() => choose(value)}>
                      <span className="cb-quiz-letter">{String.fromCharCode(65 + i)}</span>
                      {label}
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button type="button" className="cb-link-btn cb-quiz-back" onClick={() => setStep((s) => s - 1)}>
                    <ArrowLeft size={16} /> Back
                  </button>
                )}
              </div>
            )}

            {done && result && (
              <div className="cb-quiz-result">
                <div className="cb-quiz-score-card">
                  <div className={`cb-score-ring tone-${result.level.tone}`} style={{ '--p': result.pct }}>
                    <div><strong>{result.pct}%</strong><span>{result.total} / {MAX}</span></div>
                  </div>
                  <div>
                    <span className="cb-kicker">Your result</span>
                    <h1 className="cb-quiz-level">{result.level.label}</h1>
                    <p>{result.level.text}</p>
                  </div>
                </div>

                <div className="cb-quiz-areas">
                  {result.byArea.map((a) => (
                    <div key={a.key} className="cb-area-row">
                      <div className="cb-area-label">
                        <span>{a.label}</span>
                        <strong>{a.pct}%</strong>
                      </div>
                      <div className="cb-area-bar"><span style={{ width: `${a.pct}%` }} className={a.pct < 50 ? 'gap' : ''} /></div>
                      {a.pct < 50 && <small>Gap to work on</small>}
                    </div>
                  ))}
                </div>

                <div className="cb-quiz-next">
                  <div>
                    <h2>Get a free counselling call about your result</h2>
                    <p>
                      A counsellor will walk you through your gaps, suggest a learning path and share the
                      fee and next batch for the <Link to={FDE_PATH}>Forward Deployed Engineer course</Link>.
                    </p>
                    <button type="button" className="cb-link-btn" onClick={restart}><RotateCcw size={16} /> Take the check again</button>
                  </div>
                  <EnquiryForm
                    idPrefix="quiz"
                    source="FDE Readiness Check"
                    defaultCourse={FDE_COURSE_TITLE}
                    title="Discuss my result"
                    subtitle=""
                    submitLabel="Get my free call"
                    extraMessage={`Readiness score: ${result.total}/${MAX} (${result.pct}%), ${result.level.label}. ${result.byArea.map((a) => `${a.label} ${a.pct}%`).join(', ')}`}
                  />
                </div>
              </div>
            )}

            {step === -1 && (
              <p className="cb-quiz-foot"><Gauge size={16} /> This check gives guidance only. It is not an exam or admission test.</p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
