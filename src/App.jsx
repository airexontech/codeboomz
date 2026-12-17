import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { landingForPath } from './data/landing';
import ScrollToTop from './components/ScrollToTop';
import MobileCtaBar from './components/MobileCtaBar';
import PixelPageView from './components/PixelPageView';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import FdeCourse from './pages/FdeCourse';
import { LandingRoute } from './pages/LandingPage';
import ReadinessCheck from './pages/ReadinessCheck';
import Legal from './pages/Legal';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import DemoModal from './components/DemoModal';
import WhatsAppFloat from './components/WhatsAppFloat';

// The router is added by main.jsx (browser) or entry-server.jsx (build).
export default function App() {
  // Ad landing pages bring their own slim header, footer and bottom bar.
  const landing = !!landingForPath(useLocation().pathname);
  return (
    <>
      <ScrollToTop />
      <PixelPageView />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {!landing && <Navbar />}
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            
            {/* 10 New Programs (with direct route matches) */}
            <Route path="/courses/java-full-stack-ai-cloud" element={<CourseDetail courseSlug="java-full-stack-ai-cloud" />} />
            <Route path="/courses/python-full-stack-ai-ml" element={<CourseDetail courseSlug="python-full-stack-ai-ml" />} />
            <Route path="/courses/ai-powered-software-development" element={<CourseDetail courseSlug="ai-powered-software-development" />} />
            <Route path="/courses/forward-deployed-engineer" element={<FdeCourse />} />
            <Route path="/courses/generative-ai-agentic-ai" element={<CourseDetail courseSlug="generative-ai-agentic-ai" />} />
            <Route path="/courses/ai-machine-learning-engineering" element={<CourseDetail courseSlug="ai-machine-learning-engineering" />} />
            <Route path="/courses/data-science-ai-ml" element={<CourseDetail courseSlug="data-science-ai-ml" />} />
            <Route path="/courses/data-analytics-bi" element={<CourseDetail courseSlug="data-analytics-bi" />} />
            <Route path="/courses/cloud-computing-devops" element={<CourseDetail courseSlug="cloud-computing-devops" />} />
            <Route path="/courses/cybersecurity-ethical-hacking" element={<CourseDetail courseSlug="cybersecurity-ethical-hacking" />} />

            {/* Backward-Compatible Route Aliases */}
            <Route path="/courses/java-full-stack" element={<CourseDetail courseSlug="java-full-stack-ai-cloud" />} />
            <Route path="/courses/python-full-stack" element={<CourseDetail courseSlug="python-full-stack-ai-ml" />} />
            <Route path="/courses/genai" element={<CourseDetail courseSlug="generative-ai-agentic-ai" />} />
            <Route path="/courses/data-science" element={<CourseDetail courseSlug="data-science-ai-ml" />} />
            <Route path="/courses/cyber-security" element={<CourseDetail courseSlug="cybersecurity-ethical-hacking" />} />

            {/* Dynamic Route Handler for any slug */}
            <Route path="/courses/:slug" element={<CourseDetail />} />

            {/* Google Ads landing pages (separate from the course pages) */}
            <Route path="/lp/:slug" element={<LandingRoute />} />

            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/fde-readiness-check" element={<ReadinessCheck />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/privacy-policy" element={<Legal page="privacy" />} />
            <Route path="/terms" element={<Legal page="terms" />} />
            <Route path="/refund-policy" element={<Legal page="refund" />} />

            {/* Fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        {!landing && (
          <>
            <Footer />
            <MobileCtaBar />
            <WhatsAppFloat />
            <DemoModal />
          </>
        )}
      </div>
    </>
  );
}
