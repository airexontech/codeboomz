import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import { COURSES, CATEGORIES } from '../data/coursesData';
import { FDE_PATH, FDE_SLUG } from '../data/fde';
import { PHONE_DISPLAY, PHONE_E164, WHATSAPP_URL, trackPixel } from '../lib/leads';
import { openDemo } from '../lib/ui';
import AnnouncementBar from './AnnouncementBar';
import Logo from './Logo';

const groups = CATEGORIES.map((cat) => ({
  ...cat,
  courses: COURSES.filter((c) => c.categoryId === cat.id && c.slug !== FDE_SLUG),
})).filter((g) => g.courses.length);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef(null);
  const headerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setMegaOpen(false); }, [location.pathname]);

  useEffect(() => {
    const onDown = (e) => { if (megaRef.current && !megaRef.current.contains(e.target)) setMegaOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setMegaOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('cb-menu-open', mobileOpen);
    if (mobileOpen && headerRef.current) {
      const bottom = Math.round(headerRef.current.getBoundingClientRect().bottom);
      document.documentElement.style.setProperty('--cb-menu-top', `${bottom}px`);
    }
  }, [mobileOpen]);

  const coursesActive = location.pathname.startsWith('/courses') && location.pathname !== FDE_PATH;
  const demo = () => { setMobileOpen(false); openDemo({ source: `Header Book Free Demo (${location.pathname})` }); };

  return (
    <header ref={headerRef} className={`cb-header ${scrolled ? 'is-scrolled' : ''}`}>
      <AnnouncementBar />
      <div className="cb-nav">
        <div className="cb-container cb-nav-inner">
          <Link to="/" className="cb-logo" aria-label="CodeBoomz home">
            <Logo />
          </Link>

          <nav className={`cb-nav-links ${mobileOpen ? 'open' : ''}`} aria-label="Main">
            <NavLink to={FDE_PATH} className="cb-nav-fde">
              <Sparkles size={14} /> <span className="cb-fde-long">Forward Deployed Engineer</span><span className="cb-fde-short">FDE Program</span> <span className="cb-pill-new">New</span>
            </NavLink>

            <div className={`cb-mega-wrap ${megaOpen ? 'open' : ''}`} ref={megaRef}>
              <button type="button" className={`cb-nav-link ${coursesActive ? 'active' : ''}`}
                aria-expanded={megaOpen} aria-haspopup="true" onClick={() => setMegaOpen((o) => !o)}>
                Courses <ChevronDown size={16} className="cb-chev" />
              </button>
              <div className="cb-mega" role="menu">
                <Link to={FDE_PATH} className="cb-mega-feature">
                  <span className="cb-mega-flag">Flagship</span>
                  <strong>Forward Deployed Engineer</strong>
                  <span>Build and deploy real AI solutions for businesses. Live online + Kondapur classroom.</span>
                  <span className="cb-mega-cta">View program <ArrowRight size={14} /></span>
                </Link>
                <div className="cb-mega-groups">
                  {groups.map((g) => (
                    <div key={g.id} className="cb-mega-group">
                      <span className="cb-mega-head">{g.name}</span>
                      {g.courses.map((c) => (
                        <Link key={c.slug} to={c.link} className="cb-mega-item">{c.title}</Link>
                      ))}
                    </div>
                  ))}
                  <Link to="/courses" className="cb-mega-all">See all programs <ArrowRight size={14} /></Link>
                </div>
              </div>
            </div>

            <NavLink to="/pricing" className="cb-nav-link">Pricing</NavLink>
            <NavLink to="/blog" className="cb-nav-link">Blog</NavLink>
            <NavLink to="/about" className="cb-nav-link">About</NavLink>
            <NavLink to="/contact" className="cb-nav-link">Contact</NavLink>

            <div className="cb-nav-mobile-actions">
              <button type="button" className="cb-btn cb-btn-primary" onClick={demo}>Book Free Demo</button>
              <a href={`tel:+${PHONE_E164}`} className="cb-btn cb-btn-ghost">
                <Phone size={16} /> {PHONE_DISPLAY}
              </a>
            </div>
          </nav>

          <div className="cb-nav-right">
            <a href={`tel:+${PHONE_E164}`} className="cb-nav-phone"
              onClick={() => trackPixel('Contact', { method: 'call', placement: 'header' })}>
              <Phone size={16} /> <span>{PHONE_DISPLAY}</span>
            </a>
            <button type="button" className="cb-btn cb-btn-primary cb-nav-cta" onClick={demo}>Book Free Demo</button>

            <a href={`tel:+${PHONE_E164}`} className="cb-icon-btn cb-only-mobile" aria-label="Call CodeBoomz"
              onClick={() => trackPixel('Contact', { method: 'call', placement: 'header_mobile' })}>
              <Phone size={20} />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cb-icon-btn cb-icon-wa cb-only-mobile"
              aria-label="WhatsApp CodeBoomz"
              onClick={() => trackPixel('Contact', { method: 'whatsapp', placement: 'header_mobile' })}>
              <MessageCircle size={20} />
            </a>
            <button type="button" className="cb-icon-btn cb-menu-btn" onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
